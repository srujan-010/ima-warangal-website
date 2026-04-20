const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
    // Proposed By (Synced from Config)
    proposedBy: { type: String },
    proposerMembershipNo: { type: String },
    branch: { type: String },
    state: { type: String },

    // Personal Details
    name: { type: String, required: true }, // Full Name
    photo: { type: String }, // Cloudinary URL
    signature: { type: String }, // Cloudinary URL
    fatherSpouseName: { type: String },
    dob: { type: Date },
    age: { type: Number },
    aadharNo: { type: String },
    aadhaar: { type: String }, // Cloudinary URL
    permanentAddress: { type: String },

    // Clinic Communication Details
    clinicAddress: { type: String },
    mobile: { type: String, required: true },
    medicalCouncilRegNo: { type: String },
    registrationDate: { type: Date },
    certificate: { type: String }, // Cloudinary URL
    telR: { type: String },
    telW: { type: String },
    email: { type: String, required: true, unique: true },

    // Educational Details
    mbbsCollege: { type: String },
    mbbsUniversity: { type: String },
    mbbsYear: { type: String },
    pgCollege: { type: String },
    pgUniversity: { type: String },
    pgYear: { type: String },
    specialty: { type: String },
    superSpecialty: { type: String },
    ssUniversity: { type: String },
    ssYear: { type: String },

    // Admin Fields
    membershipId: { type: String, unique: true, sparse: true },
    
    // Security & Metadata
    password: { type: String, required: true },
    role: { type: String, default: 'member' },
    status: { type: String, default: 'pending' },
    paymentScreenshot: { type: String }, // Cloudinary URL
    utrNumber: { type: String }, // Transaction ID
    // Final Registration Logic
    selectedPlan: { type: String },
    amountPaid: { type: String },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('member', MemberSchema);
