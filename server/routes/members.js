const express = require('express');
const router = express.Router();
const Member = require('../models/Member');
const adminAuth = require('../middleware/adminAuth');
const { sendMembershipApprovalEmail } = require('../utils/mailer');

// @route   GET api/members
// @desc    Get all members
// @access  Private (Admin)
router.get('/', adminAuth, async (req, res) => {
    try {
        const members = await Member.find().sort({ createdAt: -1 }).select('-password');
        res.json(members);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PATCH api/members/:id/status
// @desc    Update member status
// @access  Private (Admin)
router.patch('/:id/status', adminAuth, async (req, res) => {
    const { status } = req.body;
    try {
        let member = await Member.findById(req.params.id);
        if (!member) return res.status(404).json({ msg: 'Member not found' });

        member.status = status;
        await member.save();

        if (status === 'active') {
            await sendMembershipApprovalEmail(member);
        }

        res.json(member);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
