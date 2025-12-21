import {Newsletter} from "./newsletter.model.js";


 const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({ message: "Email required" });

    const existing = await Newsletter.findOne({ email });

    if (existing) {
      if (existing.isTrashed) {
        existing.isTrashed = false;
        existing.trashedAt = null;
        await existing.save();

        return res.json({ message: "Subscription restored from trash" });
      }

      return res.status(409).json({ message: "Already subscribed" });
    }

    const data = await Newsletter.create({ email });
    res.status(201).json({ message: "Subscribed", data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const moveToTrash = async (req, res) => {
  try {
    const { id } = req.params;

    await Newsletter.findByIdAndUpdate(id, {
      isTrashed: true,
      trashedAt: new Date(),
    });

    res.json({ message: "Moved to trash" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const restoreFromTrash = async (req, res) => {
  try {
    const { id } = req.params;

    await Newsletter.findByIdAndUpdate(id, {
      isTrashed: false,
      trashedAt: null,
    });

    res.json({ message: "Restored successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const permanentDelete = async (req, res) => {
  try {
    const { id } = req.params;

    await Newsletter.findByIdAndDelete(id);

    res.json({ message: "Permanently deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getActiveSubscribers = async (req, res) => {
  const data = await Newsletter.find({ isTrashed: false });
  res.json(data);
};


export const getTrashSubscribers = async (req, res) => {
  const data = await Newsletter.find({ isTrashed: true });
  res.json(data);
};

export {subscribeNewsletter}