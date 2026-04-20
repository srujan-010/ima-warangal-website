const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    time: { type: String },
    location: { type: String, required: true },
    image: { type: String },
    registrationFee: { type: String, default: '0' },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('event', EventSchema);
