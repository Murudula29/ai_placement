const Ticket = require("../models/Ticket");
const nodemailer = require("nodemailer");

// ✅ Email setup (using Gmail SMTP)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ✅ Create a new ticket
exports.createTicket = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const ticket = await Ticket.create({
      name,
      email,
      message,
      status: "Pending",
    });

    res.status(201).json({
      message: "Ticket submitted successfully!",
      ticket,
    });
  } catch (err) {
    console.error("❌ Error saving ticket:", err);
    res.status(500).json({ error: "Server error while creating ticket." });
  }
};

// ✅ Fetch all tickets (for TPO)
exports.getAllTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tickets." });
  }
};

// ✅ Resolve ticket + send email
exports.resolveTicket = async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status: "Resolved" },
      { new: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({ error: "Ticket not found." });
    }

    // ✅ Send Email Notification to Student
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: updatedTicket.email,
      subject: "Your Support Ticket Has Been Resolved",
      html: `
        <h2>Hello ${updatedTicket.name},</h2>
        <p>We’ve reviewed your support ticket regarding:</p>
        <blockquote>${updatedTicket.message}</blockquote>
        <p>✅ <b>Status:</b> Resolved</p>
        <p>If you still face any issues, feel free to reach out again.</p>
        <p style="margin-top:10px;">Best Regards,<br/>Placement Cell Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${updatedTicket.email}`);

    res.json({
      message: "Ticket resolved and email sent successfully!",
      updatedTicket,
    });
  } catch (err) {
    console.error("❌ Error resolving ticket:", err);
    res.status(500).json({ error: "Failed to resolve ticket." });
  }
};
