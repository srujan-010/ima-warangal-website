const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Member = require('../models/Member');
const { userUpload } = require('../middleware/upload');
const { sendMembershipSubmissionEmail } = require('../utils/mailer');
require('dotenv').config();

// @route   POST api/auth/register
// @desc    Register a new member
// @access  Public
router.post('/register', (req, res, next) => {
    // Check if the request is multipart (contains files)
    const contentType = req.headers['content-type'] || '';
    if (contentType.includes('multipart/form-data')) {
        return userUpload(req, res, (err) => {
            if (err) {
                console.error('CRITICAL UPLOAD ERROR:', err);
                return res.status(500).json({ 
                    msg: 'Document upload failed. This usually happens if the Cloudinary credentials are incorrect or the file is too large.',
                    error: err.message,
                    tip: 'Try uploading smaller images (under 1MB) or check server Cloudinary logs.'
                });
            }
            next();
        });
    }
    // If JSON, skip multer and go to next handler
    next();
}, async (req, res) => {
    console.log('--- New Registration Attempt ---');
    console.log('Body keys:', Object.keys(req.body));
    console.log('Files received:', req.files ? Object.keys(req.files) : 'None');

    const { email, mobile, password, name } = req.body;

    try {
        if (!password) {
            return res.status(400).json({ msg: 'Password is required' });
        }
        if (!email || !name) {
             return res.status(400).json({ msg: 'Name and Email are required' });
        }
        let member = await Member.findOne({ $or: [{ email }, { mobile }] });
        if (member) {
            return res.status(400).json({ msg: 'Member with this email or mobile already exists' });
        }

        // Handle File URLs from Cloudinary
        const fileUrls = {};
        if (req.files) {
            if (req.files.photo) fileUrls.photo = req.files.photo[0].path;
            if (req.files.signature) fileUrls.signature = req.files.signature[0].path;
            if (req.files.aadhaar) fileUrls.aadhaar = req.files.aadhaar[0].path;
            if (req.files.certificate) fileUrls.certificate = req.files.certificate[0].path;
            if (req.files.paymentScreenshot) fileUrls.paymentScreenshot = req.files.paymentScreenshot[0].path;
        }

        // Create new member with body data and file URLs
        member = new Member({
            ...req.body,
            ...fileUrls
        });

        const salt = await bcrypt.genSalt(10);
        member.password = await bcrypt.hash(password, salt);

        await member.save();

        // Send Detailed Application Receipt Email
        await sendMembershipSubmissionEmail(member);

        const payload = {
            member: {
                id: member.id,
                role: member.role,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: 360000 },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (err) {
        console.error('REGISTRATION ERROR:', err);
        res.status(500).json({ 
            msg: 'Server error during registration',
            error: err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        });
    }
});

// @route   POST api/auth/login
// @desc    Authenticate member & get token
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Special check for hardcoded Admin credentials
        if (email === 'info.imawarangal@gmail.com' && password === 'IMAWarangal@2026') {
            const payload = {
                member: {
                    id: 'admin_001',
                    role: 'admin',
                },
            };

            return jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: '24h' },
                (err, token) => {
                    if (err) throw err;
                    res.json({ token, role: 'admin' });
                }
            );
        }

        let member = await Member.findOne({ email });
        if (!member) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, member.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = {
            member: {
                id: member.id,
                role: member.role,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: 360000 },
            (err, token) => {
                if (err) throw err;
                res.json({ token, role: member.role });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error: ' + err.message });
    }
});

module.exports = router;
