const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const { videoUpload, cloudinary } = require('../middleware/upload');

// @route   GET api/videos
// @desc    Get all videos
// @access  Public
router.get('/', async (req, res) => {
    try {
        const videos = await Video.find().sort({ createdAt: -1 });
        res.json(videos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/videos
// @desc    Add new video
// @access  Public (Should be Admin only)
router.post('/', videoUpload, async (req, res) => {
    const { videoType, videoUrl, videoTitle } = req.body;

    try {
        if (videoType === 'youtube') {
            if (!videoUrl) return res.status(400).json({ msg: 'YouTube URL is required' });
            
            const newVideo = new Video({
                title: videoTitle || 'YouTube Video',
                videoType: 'youtube',
                videoUrl: videoUrl
            });
            await newVideo.save();
            return res.json(newVideo);
        } else if (videoType === 'local') {
            if (!req.file) return res.status(400).json({ msg: 'Video file is required' });
            
            const newVideo = new Video({
                title: videoTitle || 'Local Video',
                videoType: 'local',
                videoUrl: req.file.path,
                public_id: req.file.filename // Cloudinary public_id
            });
            await newVideo.save();
            return res.json(newVideo);
        } else {
            return res.status(400).json({ msg: 'Invalid video type' });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   DELETE api/videos/:id
// @desc    Delete video
// @access  Public (Should be Admin only)
router.delete('/:id', async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) {
            return res.status(404).json({ msg: 'Video not found' });
        }

        // Delete from Cloudinary if it's a local video
        if (video.videoType === 'local' && video.public_id) {
            await cloudinary.uploader.destroy(video.public_id, { resource_type: 'video' });
        }

        await Video.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Video removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Video not found' });
        }
        res.status(500).send('Server error');
    }
});

module.exports = router;
