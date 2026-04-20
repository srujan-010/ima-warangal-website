const express = require('express');
const router = express.Router();
const Config = require('../models/Config');
const { eventUpload } = require('../middleware/upload');
const adminAuth = require('../middleware/adminAuth');

// @route   GET api/config
// @desc    Get global application settings
// @access  Public
router.get('/', async (req, res) => {
    try {
        let config = await Config.findOne();
        
        // If we found a document with a non-standard ID or corrupted data, 
        // we might want to ensure it's clean.
        if (!config) {
            config = new Config();
            await config.save();
        }
        res.json(config);
    } catch (err) {
        console.error('Config Error:', err);
        // Fallback for extreme cases where DB record is corrupted
        res.json({
            proposedBy: 'Pradeep Kumar N',
            proposerMembershipNo: 'KAR/12481/5/5289/182072/2013-14/L',
            branch: 'Bangalore',
            state: 'Karnataka',
            eventPaymentQr: '',
            eventUpiId: ''
        });
    }
});

// @access  Admin
router.post('/', adminAuth, eventUpload, async (req, res) => {
    const { proposedBy, proposerMembershipNo, branch, state, eventUpiId } = req.body;

    try {
        let config = await Config.findOne();
        
        const updateData = { 
            proposedBy, 
            proposerMembershipNo, 
            state, 
            eventUpiId,
            updatedAt: Date.now() 
        };

        if (req.file) {
            updateData.eventPaymentQr = req.file.path;
        } else if (req.body.removeQr === 'true') {
            updateData.eventPaymentQr = '';
        }

        if (config) {
            // Update
            config = await Config.findOneAndUpdate(
                { _id: config.id },
                { $set: updateData },
                { new: true }
            );
        } else {
            // Create
            config = new Config(updateData);
            await config.save();
        }
        res.json(config);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
