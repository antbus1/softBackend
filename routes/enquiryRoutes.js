const Enquiry = require("../models/Enquiry");
const nodemailer = require("nodemailer");

exports.submitEnquiry = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newEnquiry = await Enquiry.create({ name, email, message });

    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: "New Enquiry Received",
      html: `
        <h2>New Enquiry</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b><br/>${message}</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Enquiry submitted successfully!",
      enquiry: newEnquiry,
    });
  } catch (error) {
    console.error("Enquiry error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
