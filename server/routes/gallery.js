const express = require('express');
const router = express.Router();
const { cloudinary, galleryUpload } = require('../middleware/upload');
const Gallery = require('../models/Gallery');
const adminAuth = require('../middleware/adminAuth');
const multer = require('multer');

// Create a single image uploader based on the same storage if needed, 
// but since we want to handle single uploads in this new route:
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/gallery',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});
const upload = multer({ storage });

// @route   GET /api/gallery
// @desc    Get all gallery images
router.get('/', async (req, res) => {
    try {
        const photos = await Gallery.find().sort({ createdAt: -1 });
        res.json(photos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST /api/gallery
// @desc    Upload new gallery image
// @access  Admin
router.post('/', adminAuth, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });

        const newPhoto = new Gallery({
            imageUrl: req.file.path,
            public_id: req.file.filename,
            title: req.body.title || ''
        });

        const photo = await newPhoto.save();
        res.json(photo);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   DELETE /api/gallery/:id
// @desc    Delete gallery image
// @access  Admin
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        const photo = await Gallery.findById(req.params.id);
        if (!photo) return res.status(404).json({ msg: 'Photo not found' });

        // Delete from Cloudinary
        await cloudinary.uploader.destroy(photo.public_id);
        
        await Gallery.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Photo removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
