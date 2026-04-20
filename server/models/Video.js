const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
    title: { type: String, default: 'Featured Video' },
    videoType: { type: String, enum: ['youtube', 'local'], required: true },
    videoUrl: { type: String, required: true },
    public_id: { type: String }, // For Cloudinary
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Video', VideoSchema);
