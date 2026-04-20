const mongoose = require('mongoose');

const ConfigSchema = new mongoose.Schema({
    proposedBy: { type: String, default: 'Pradeep Kumar N' },
    proposerMembershipNo: { type: String, default: 'KAR/12481/5/5289/182072/2013-14/L' },
    branch: { type: String, default: 'Bangalore' },
    state: { type: String, default: 'Karnataka' },
    eventPaymentQr: { type: String, default: '' },
    eventUpiId: { type: String, default: '' },
    updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('config', ConfigSchema);
