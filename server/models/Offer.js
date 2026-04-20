const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String, default: 'Limited Time Offer' },
    description: { type: String },
    startDate: { type: String },
    endDate: { type: String },
    isActive: { type: Boolean, default: false },
    fees: [
        {
            label: { type: String },
            price: { type: String },
            originalPrice: { type: String }
        }
    ],
    ctaText: { type: String, default: 'Join IMA' },
    ctaLink: { type: String, default: '/join' },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('offer', OfferSchema);
