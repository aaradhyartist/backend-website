// Registration Email HTML
export const registrationEmail = ({ name }) => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; background:#f9f9f9; padding:20px;">
        <div style="max-width:600px; margin:0 auto; background:#fff; padding:20px; border-radius:8px; border:1px solid #eaeaea;">
          <h2 style="color:#007bff;">Welcome, ${name}!</h2>
          <p>Your registration was successful. We are thrilled to have you on board.</p>
        </div>
      </body>
    </html>
  `;
};

// OTP Email HTML
export const otpEmail = ({ name, otp }) => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; background:#f9f9f9; padding:20px;">
        <div style="max-width:600px; margin:0 auto; background:#fff; padding:20px; border-radius:8px; border:1px solid #eaeaea; text-align:center;">
          <h2 style="color:#007bff;">Your OTP Code</h2>
          <p>Hi ${name}, use the OTP below to verify your account:</p>
          <h3 style="color:#007bff;">${otp}</h3>
          <p>This OTP is valid for 10 minutes.</p>
        </div>
      </body>
    </html>
  `;
};

// Forgot Password Email HTML
export const forgotPasswordEmail = ({ name, resetLink }) => {
  return `
    <html>
      <body style="font-family: Arial, sans-serif; background:#f9f9f9; padding:20px;">
        <div style="max-width:600px; margin:0 auto; background:#fff; padding:20px; border-radius:8px; border:1px solid #eaeaea; text-align:center;">
          <h2 style="color:#007bff;">Password Reset</h2>
          <p>Hi ${name}, we received a request to reset your password.</p>
          <a href="${resetLink}" style="display:inline-block; padding:10px 20px; background:#007bff; color:#fff; text-decoration:none; border-radius:5px;">Reset Password</a>
          <p>If you didn't request this, ignore this email.</p>
        </div>
      </body>
    </html>
  `;
};
// Reply-to-customer Email HTML (sent from the admin panel)
export const contactReplyEmail = ({ name, replyMessage, subject }) => {
  const accent = "#DC2626";
  const dark = "#111111";
  const muted = "#6b7280";
  const appName = process.env.APP_NAME || "AaradhyArtist";

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #ececee; margin: 0; padding: 40px 10px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.12); border: 1px solid #e5e5e7;">

          <div style="background-color: ${dark}; padding: 28px 30px; text-align: center;">
            <div style="font-size: 22px; font-weight: 800; letter-spacing: -0.5px; color: #ffffff; text-transform: uppercase;">
              Aaradhy<span style="color: ${accent};">Artist</span>
            </div>
          </div>
          <div style="background-color: ${accent}; height: 4px;"></div>

          <div style="padding: 38px 30px;">
            <p style="color: ${dark}; font-size: 16px; margin: 0 0 18px 0; font-weight: 600;">
              Hi ${name || "there"},
            </p>
            ${subject ? `<p style="color: ${muted}; font-size: 13px; margin: 0 0 18px 0;">Re: <strong style="color:${dark};">${subject}</strong></p>` : ""}
            <div style="color: #3f3f46; line-height: 1.7; font-size: 15px; white-space: pre-wrap;">${replyMessage ? replyMessage.replace(/\n/g, '<br>') : ""}</div>
            <div style="margin-top: 32px; padding-top: 22px; border-top: 1px solid #ececee;">
              <p style="font-size: 14px; color: ${dark}; margin: 0; font-weight: 600;">— The ${appName} Team</p>
            </div>
          </div>

          <div style="background-color: ${dark}; padding: 22px 20px; text-align: center;">
            <p style="font-size: 12px; color: #8a8a8f; margin: 0;">
              You're receiving this because you contacted <span style="color: #ffffff; font-weight: 600;">${appName}</span>.
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
};

// Contact Details Email HTML
export const contactDetailsEmail = ({
  name,
  email,
  mobile,
  subject,
  message,
}) => {
  // AaradhyArtist brand palette
  const accent = "#DC2626"; // red
  const dark = "#111111"; // near-black
  const textColor = "#1a1a1a";
  const muted = "#6b7280";
  const lightBg = "#f6f6f7";
  const appName = process.env.APP_NAME || "AaradhyArtist";

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #ececee; margin: 0; padding: 40px 10px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.12); border: 1px solid #e5e5e7;">

          <!-- Dark brand header -->
          <div style="background-color: ${dark}; padding: 28px 30px; text-align: center;">
            <div style="font-size: 22px; font-weight: 800; letter-spacing: -0.5px; color: #ffffff; text-transform: uppercase;">
              Aaradhy<span style="color: ${accent};">Artist</span>
            </div>
          </div>

          <!-- Accent rule -->
          <div style="background-color: ${accent}; height: 4px;"></div>

          <div style="padding: 38px 30px;">
            <span style="display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; color: ${accent}; background-color: rgba(220,38,38,0.08); padding: 5px 12px; border-radius: 999px; margin-bottom: 16px;">
              New Inquiry
            </span>
            <h2 style="color: ${dark}; margin: 0 0 8px 0; font-size: 24px; font-weight: 800;">
              You've got a new lead
            </h2>
            <p style="color: ${muted}; font-size: 15px; margin: 0 0 28px 0; line-height: 1.5;">
              A new submission came in through the ${appName} contact form.
            </p>

            <div style="background-color: ${lightBg}; border-radius: 10px; padding: 20px 22px; margin-bottom: 28px; border: 1px solid #ececee;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
                <tr>
                  <td style="padding: 9px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: ${accent}; font-weight: 800; width: 30%; vertical-align: top;">Name</td>
                  <td style="padding: 9px 0; font-size: 15px; color: ${textColor};">${name || "Not provided"}</td>
                </tr>
                <tr>
                  <td style="padding: 9px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: ${accent}; font-weight: 800; vertical-align: top;">Email</td>
                  <td style="padding: 9px 0; font-size: 15px;">
                    <a href="mailto:${email}" style="color: ${dark}; text-decoration: none; font-weight: 600;">${email || "-"}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 9px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: ${accent}; font-weight: 800; vertical-align: top;">Phone</td>
                  <td style="padding: 9px 0; font-size: 15px; color: ${textColor};">${mobile || "-"}</td>
                </tr>
                <tr>
                  <td style="padding: 9px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: ${accent}; font-weight: 800; vertical-align: top;">Subject</td>
                  <td style="padding: 9px 0; font-size: 15px; color: ${textColor}; font-weight: 600;">${subject || "No Subject"}</td>
                </tr>
              </table>
            </div>

            <div style="margin-top: 6px;">
              <h3 style="font-size: 13px; color: ${dark}; margin: 0 0 12px 0; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;">Message</h3>
              <div style="background-color: #fafafa; border-left: 4px solid ${accent}; padding: 16px 20px; color: #3f3f46; line-height: 1.65; font-size: 15px; border-radius: 0 6px 6px 0;">
                ${message ? message.replace(/\n/g, '<br>') : "No message provided."}
              </div>
            </div>

            <div style="margin-top: 34px; text-align: center;">
              <a href="mailto:${email}" style="background-color: ${accent}; color: #ffffff; padding: 13px 28px; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 14px; display: inline-block;">
                Reply Directly via Email
              </a>
            </div>
          </div>

          <!-- Dark footer -->
          <div style="background-color: ${dark}; padding: 22px 20px; text-align: center;">
            <p style="font-size: 12px; color: #8a8a8f; margin: 0;">
              Automated notification from <span style="color: #ffffff; font-weight: 600;">${appName}</span>.
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
}