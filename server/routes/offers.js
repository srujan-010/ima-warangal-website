const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');

// @route   GET api/offers/active
// @desc    Get the active offer for the popup
// @access  Public
router.get('/active', async (req, res) => {
    try {
        const offer = await Offer.findOne({ isActive: true });
        if (!offer) {
            return res.json({ isActive: false });
        }
        res.json(offer);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/offers
// @desc    Get all offers (for admin management)
// @access  Public (Should be protected in production)
router.get('/', async (req, res) => {
    try {
        const offers = await Offer.find();
        res.json(offers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/offers
// @desc    Create/Update offer
// @access  Public (Should be protected in production)
router.post('/', async (req, res) => {
    const { title, subtitle, description, startDate, endDate, isActive, fees, ctaText, ctaLink } = req.body;

    try {
        let offer = await Offer.findOne(); // For now just use one offer setting
        
        if (offer) {
            // Update
            offer = await Offer.findOneAndUpdate(
                { _id: offer.id },
                { $set: { title, subtitle, description, startDate, endDate, isActive, fees, ctaText, ctaLink, updatedAt: Date.now() } },
                { new: true }
            );
        } else {
            // Create
            offer = new Offer({
                title, subtitle, description, startDate, endDate, isActive, fees, ctaText, ctaLink
            });
            await offer.save();
        }
        res.json(offer);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
