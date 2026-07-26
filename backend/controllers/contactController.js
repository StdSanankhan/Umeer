const nodemailer = require("nodemailer");

// @desc    Send contact email
const sendContactEmail = async (req, res) => {
  try {
    const { email, message } = req.body;

    if (!email || !message) {
      return res.status(400).json({ message: "Email and message are required" });
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      // For demo purposes if SMTP is not configured
      console.log("Contact submission received (SMTP not configured):", { email, message });
      return res.status(200).json({ message: "Message received successfully. (SMTP not configured)" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"FLEXORA" <${process.env.SMTP_USER}>`,
      replyTo: email,
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      subject: `[FLEXORA SUPPORT] - New Message from ${email}`,
      html: `
        <h2>New Contact Formulation Submission</h2>
        <p><strong>From:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
        <hr />
        <p>Sent from FLEXORA Platform Contact Form</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Contact email sent to admin");

    res.status(200).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error sending contact email:", error);
    res.status(500).json({ message: "Error sending message. Please try again later." });
  }
};

module.exports = { sendContactEmail };
