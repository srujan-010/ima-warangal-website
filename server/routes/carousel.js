const express = require('express');
const router = express.Router();
const Carousel = require('../models/Carousel');
const { carouselUpload } = require('../middleware/upload');
const adminAuth = require('../middleware/adminAuth');

// @route   GET api/carousel
// @desc    Get all carousel images
// @access  Public
router.get('/', async (req, res) => {
    try {
        const images = await Carousel.find().sort({ order: 1, createdAt: -1 });
        res.json(images);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/carousel
// @desc    Add new carousel images
// @access  Admin
router.post('/', adminAuth, carouselUpload, async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ msg: 'Please select images to upload' });
        }

        const newImages = [];
        for (const file of req.files) {
            const carouselImage = new Carousel({
                image: file.path, // Cloudinary URL
            });
            await carouselImage.save();
            newImages.push(carouselImage);
        }

        res.json(newImages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   DELETE api/carousel/:id
// @desc    Delete a carousel image
// @access  Admin
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        await Carousel.findByIdAndDelete(req.params.id);
        // Note: Actual deletion from Cloudinary requires Cloudinary SDK's destroy method
        // which can be implemented later if strict space management is needed.
        res.json({ msg: 'Carousel image removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
