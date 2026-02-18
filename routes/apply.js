const express = require("express");
const router = express.Router();
const multer = require("multer");
const nodemailer = require("nodemailer");
const Application = require("../models/Application");

// 1. Storage Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// 2. Transporter (Nodemailer configuration)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// --- ROUTES ---

// A. POST Route: Submit Application
router.post("/apply", upload.single("resume"), async (req, res) => {
  try {
    const { fullName, mobile, designation } = req.body;
    const resumeUrl = req.file ? req.file.path : "";

    const newApplication = new Application({
      fullName,
      mobile,
      designation,
      resumeUrl,
    });

    await newApplication.save();

    // Email Logic
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Application: ${designation} - ${fullName}`,
      text: `Hi Admin,\n\nYou have received a new application.\n\nName: ${fullName}\nMobile: ${mobile}\nDesignation: ${designation}\n\nPlease find the attached resume.`,
      attachments: req.file ? [
        {
          filename: req.file.originalname,
          path: req.file.path,
        },
      ] : [],
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) console.log("❌ Email Error:", error.message);
      else console.log("✅ Email Sent:", info.response);
    });

    res.status(201).json({ message: "Success!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
});

// B. GET Route: Fetch all applications (Admin)
router.get("/applications", async (req, res) => {
  try {
    const applications = await Application.find().sort({ appliedAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

// C. DELETE Route: Delete application
router.delete('/applications/:id', async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;