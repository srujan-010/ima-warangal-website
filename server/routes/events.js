const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { eventUpload } = require('../middleware/upload');
const adminAuth = require('../middleware/adminAuth');

// @route   GET api/events
// @desc    Get all events
// @access  Public
router.get('/', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: -1 });
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/events/:id
// @desc    Get event by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }
        res.json(event);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Event not found' });
        }
        res.status(500).send('Server error');
    }
});

// @route   POST api/events
// @desc    Add new event
// @access  Admin
router.post('/', adminAuth, eventUpload, async (req, res) => {
    try {
        const { title, description, date, time, location, registrationFee } = req.body;
        
        let imageUrl = '';
        if (req.file) {
            imageUrl = req.file.path;
        }

        const newEvent = new Event({
            title,
            description,
            date,
            time,
            location,
            image: imageUrl,
            registrationFee: registrationFee || '0'
        });

        const event = await newEvent.save();
        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   PUT api/events/:id
// @desc    Update an event
// @access  Admin
router.put('/:id', adminAuth, eventUpload, async (req, res) => {
    try {
        const { title, description, date, time, location, registrationFee } = req.body;
        
        let updateData = {
            title,
            description,
            date,
            time,
            location,
            registrationFee: registrationFee || '0'
        };

        if (req.file) {
            updateData.image = req.file.path;
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true }
        );

        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }

        res.json(event);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Event not found' });
        }
        res.status(500).send('Server error');
    }
});

// @route   DELETE api/events/:id
// @desc    Delete an event
// @access  Admin
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }

        await Event.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Event removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Event not found' });
        }
        res.status(500).send('Server error');
    }
});

module.exports = router;
