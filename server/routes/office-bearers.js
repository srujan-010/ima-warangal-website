const express = require('express');
const router = express.Router();
const OfficeBearer = require('../models/OfficeBearer');
const { staffUpload } = require('../middleware/upload');

// @route   GET api/office-bearers
// @desc    Get all office bearers
// @access  Public
router.get('/', async (req, res) => {
    try {
        const bearers = await OfficeBearer.find().sort({ type: 1, order: 1 });
        res.json(bearers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/office-bearers
// @desc    Add new office bearer
// @access  Public (Should be Admin)
router.post('/', staffUpload, async (req, res) => {
    try {
        const { name, role, type, year, order } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ msg: 'Image is required' });
        }

        const newBearer = new OfficeBearer({
            name,
            role,
            type,
            year,
            order,
            image: req.file.path, // Cloudinary URL
        });

        const bearer = await newBearer.save();
        res.json(bearer);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   PUT api/office-bearers/:id
// @desc    Update an office bearer
// @access  Public (Should be Admin)
router.put('/:id', staffUpload, async (req, res) => {
    try {
        const { name, role, type, year, order } = req.body;
        
        const updateData = { name, role, type, year, order };
        
        // If a new file is uploaded, update the image field
        if (req.file) {
            updateData.image = req.file.path; // New Cloudinary URL
        }

        const bearer = await OfficeBearer.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true }
        );

        if (!bearer) {
            return res.status(404).json({ msg: 'Office bearer not found' });
        }

        res.json(bearer);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   DELETE api/office-bearers/:id
router.delete('/:id', async (req, res) => {
    try {
        await OfficeBearer.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Office bearer removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
