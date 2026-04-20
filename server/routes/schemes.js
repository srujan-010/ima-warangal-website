const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const { schemeUpload } = require('../middleware/upload');
const Scheme = require('../models/Scheme');

// @route    GET api/schemes
// @desc     Get all schemes
// @access   Public
router.get('/', async (req, res) => {
    try {
        const schemes = await Scheme.find().sort({ order: 1 });
        res.json(schemes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route    POST api/schemes
// @desc     Create a scheme
// @access   Public (Should be Admin)
router.post('/', adminAuth, schemeUpload, async (req, res) => {
    try {
        const { title, description, order } = req.body;
        
        let image = '';
        if (req.file) {
            image = req.file.path; // Cloudinary URL
        }

        const newScheme = new Scheme({
            title,
            description,
            image,
            order
        });

        const scheme = await newScheme.save();
        res.json(scheme);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route    PUT api/schemes/:id
// @desc     Update a scheme
// @access   Public (Should be Admin)
router.put('/:id', adminAuth, schemeUpload, async (req, res) => {
    try {
        const { title, description, order } = req.body;

        let schemeFields = {};
        if (title) schemeFields.title = title;
        if (description) schemeFields.description = description;
        if (order !== undefined) schemeFields.order = order;
        if (req.file) {
            schemeFields.image = req.file.path;
        }

        let scheme = await Scheme.findById(req.params.id);

        if (!scheme) return res.status(404).json({ msg: 'Scheme not found' });

        scheme = await Scheme.findByIdAndUpdate(
            req.params.id,
            { $set: schemeFields },
            { new: true }
        );

        res.json(scheme);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route    DELETE api/schemes/:id
// @desc     Delete a scheme
// @access   Public (Should be Admin)
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        const scheme = await Scheme.findById(req.params.id);

        if (!scheme) {
            return res.status(404).json({ msg: 'Scheme not found' });
        }

        await scheme.deleteOne();
        res.json({ msg: 'Scheme removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Scheme not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
