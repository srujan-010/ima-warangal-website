const mongoose = require('mongoose');

const OfficeBearerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    image: { type: String, required: true }, // Cloudinary URL
    type: { type: String, enum: ['Core', 'Executive'], default: 'Executive' },
    year: { type: String, default: '2025-26' },
    order: { type: Number, default: 0 }, // For manual sorting if needed
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('office-bearer', OfficeBearerSchema);
