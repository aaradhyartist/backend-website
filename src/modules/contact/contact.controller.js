import { contactDetailsEmail, contactReplyEmail } from "../../emailtamplate/auth.tamplate.js";
import { customPaginate } from "../../utils/customPaginate.js";
import sendEmail from "../../utils/mailHelper.js";
import { failure, success } from "../../utils/responseHandler.js";
import Contact from "./contact.model.js";

export const createContact = async (req, res) => {
  try {
    const { name, email, mobile, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required",
      });
    }
    const contact = await Contact.create({
      name,
      email,
      mobile,
      subject,
      message,
    });

    // Notify admin by email, but don't fail the request if email is down —
    // the inquiry is already saved, so the user should still get success.
    sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Request",
      html: contactDetailsEmail(contact.toObject()),
    }).catch((err) => console.error("Contact notification email failed:", err.message));

    return res.status(200).json(
      success({
        data: contact,
        message: "Contact created successfully",
        code: "CREATED",
      })
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create contact inquiry",
    });
  }
};

export const getAllContacts = async (req, res) => {
  try {
    const { status = "all", search = "", page = 1, limit = 10 } = req.query;

    const query = {};
    if (status !== "all") query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }

    const data = await customPaginate(Contact, query, { page, limit })

    // const total = await Contact.countDocuments(query);

    return res.status(200).json(
      success({
        data: data,
        message: "Contact fetched successfully",
        code: "CONTACT_FETCH_SUCCESS",
      })
    );
  } catch (error) {
    return res.status(500).json(
      failure({
        message: error.message,
        code: "SERVER_ERROR",
        details: error,
      })
    );
  }
};

export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }
    return res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact",
    });
  }
};

export const replyToContact = async (req, res) => {
  try {
    const { replyMessage } = req.body;

    if (!replyMessage) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required",
      });
    }
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    contact.adminReply = {
      replied: true,
      repliedBy: req.user?._id, // admin user
      repliedAt: new Date(),
      replyMessage,
    };
    contact.status = "replied";

    await contact.save();

    // Email the reply to the person (non-blocking)
    sendEmail({
      to: contact.email,
      subject: `Re: ${contact.subject || "Your inquiry"} — ${process.env.APP_NAME || "AaradhyArtist"}`,
      html: contactReplyEmail({
        name: contact.name,
        replyMessage,
        subject: contact.subject,
      }),
    }).catch((err) => console.error("Reply email failed:", err.message));

    return res.json({
      success: true,
      message: "Reply sent successfully",
      data: contact,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to reply to contact",
    });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["new", "replied", "closed"].includes(status)) {
      return res.status(400).json(
        failure({ message: "Invalid status", code: "BAD_REQUEST" })
      );
    }
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!contact) {
      return res.status(404).json(
        failure({ message: "Contact not found", code: "NOT_FOUND" })
      );
    }
    return res.status(200).json(
      success({ data: contact, message: "Status updated", code: "STATUS_UPDATED" })
    );
  } catch (error) {
    return res.status(500).json(
      failure({ message: error.message, code: "SERVER_ERROR", details: error })
    );
  }
};



export const deleteById = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json(
        failure({
          message: "inquiry not found",
          code: "NOT_FOUND",
        })
      );
    }
    return res.status(200).json(
      success({
        data: contact,
        message: "Contact deleted successfully",
        code: "CONTACT_DELETE_SUCCESS",
      })
    );
  } catch (error) {
    return res.status(500).json(
      failure({
        message: error.message,
        code: "SERVER_ERROR",
        details: error,
      })
    );
  }
};
