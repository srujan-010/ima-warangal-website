const express = require('express');
const router = express.Router();
const EventRegistration = require('../models/EventRegistration');
const Event = require('../models/Event');
const { paymentUpload } = require('../middleware/upload');
const { sendEventConfirmationEmail, sendEventSubmissionEmail } = require('../utils/mailer');
const adminAuth = require('../middleware/adminAuth');

// @route   POST api/event-registrations
// @desc    Register for an event
// @access  Public
router.post('/', paymentUpload, async (req, res) => {
    try {
        const { eventId, name, contact, email, doctorId, utrNumber } = req.body;

        // Verify event exists
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }

        const registrationData = {
            eventId,
            eventTitle: event.title,
            name,
            contact,
            email,
            doctorId,
            utrNumber,
            status: 'pending'
        };

        if (req.file) {
            registrationData.paymentScreenshot = req.file.path;
        }

        const newRegistration = new EventRegistration(registrationData);

        const registration = await newRegistration.save();
        
        // Trigger Application Received Email (Async)
        sendEventSubmissionEmail(email, name, event.title);

        res.json(registration);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/event-registrations
// @desc    Get all registrations
// @access  Admin
router.get('/', adminAuth, async (req, res) => {
    try {
        const registrations = await EventRegistration.find().sort({ registeredAt: -1 });
        res.json(registrations);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @desc    Update registration status
// @access  Admin
router.patch('/:id/status', adminAuth, async (req, res) => {
    try {
        const { status } = req.body;
        const registration = await EventRegistration.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!registration) {
            return res.status(404).json({ msg: 'Registration not found' });
        }

        // Send confirmation email if status is confirmed
        if (status === 'confirmed') {
            const bookingId = `IMA-BK-${registration._id.toString().slice(-6).toUpperCase()}`;
            await sendEventConfirmationEmail(
                registration.email,
                registration.name,
                registration.eventTitle,
                bookingId
            );
        }

        res.json(registration);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
