const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String
    },
    order: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('scheme', SchemeSchema);
