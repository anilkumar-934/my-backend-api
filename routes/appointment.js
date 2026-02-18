const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

// 1. అపాయింట్‌మెంట్ బుక్ చేయడానికి (User side)
router.post('/book', async (req, res) => {
    try {
        const { fullName, phone, requirements } = req.body;
        const newApp = new Appointment({ fullName, phone, requirements });
        await newApp.save();

        // Email పంపడం
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: `New Appointment: ${fullName}`,
            text: `Name: ${fullName}\nPhone: ${phone}\nRequirements: ${requirements}`
        };
        transporter.sendMail(mailOptions);

        res.status(201).json({ message: "Booked!" });
    } catch (err) { res.status(500).json({ error: "Server Error" }); }
});

// 2. అపాయింట్‌మెంట్స్ అన్నీ చూడటానికి (Admin side)
router.get('/list', async (req, res) => {
    try {
        const apps = await Appointment.find().sort({ appliedAt: -1 });
        res.json(apps);
    } catch (err) { res.status(500).json({ error: "Fetch failed" }); }
});
// Appointment Delete
router.delete('/:id', async (req, res) => { // ikkada kavalante /list/:id kadu, just /:id
    try {
        const Appointment = require('../models/Appointment'); // Model import check
        await Appointment.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
