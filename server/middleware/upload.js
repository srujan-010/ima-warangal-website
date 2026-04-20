const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

// Configure Common Validation
const fileFilter = (req, file, cb) => {
    const allowedImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp', 'image/avif'];
    const allowedDocTypes = ['application/pdf'];

    if (allowedImageTypes.includes(file.mimetype) || allowedDocTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Unsupported file format. Only JPG, PNG, WEBP, AVIF and PDF are allowed.'), false);
    }
};

// Storage for User Registration
const userStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/users',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'pdf', 'webp', 'avif'],
    },
});

// Storage for Gallery
const galleryStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/gallery',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});

// Storage for Staff/Office Bearers
const staffStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/staff',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});

// User Upload Middleware
const userUpload = multer({
    storage: userStorage,
    limits: {
        fileSize: 8 * 1024 * 1024, // 8MB per file
    },
    fileFilter: fileFilter,
}).fields([
    { name: 'photo', maxCount: 1 },
    { name: 'signature', maxCount: 1 },
    { name: 'aadhaar', maxCount: 1 },
    { name: 'certificate', maxCount: 1 },
    { name: 'paymentScreenshot', maxCount: 1 },
]);

// Gallery Upload Middleware
const galleryUpload = multer({
    storage: galleryStorage,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2MB max for images
    },
    fileFilter: fileFilter,
}).array('images', 20); // Allow up to 20 images

// Staff Upload Middleware
const staffUpload = multer({
    storage: staffStorage,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2MB max for images
    },
    fileFilter: fileFilter,
}).single('image');

// Storage for Carousel
const carouselStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/carousel',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});

// Carousel Upload Middleware
const carouselUpload = multer({
    storage: carouselStorage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB max for carousel images
    },
    fileFilter: fileFilter,
}).array('images', 5); // Limit 5 carousel images upload at once

// Storage for Events
const eventStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/events',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});

// Event Upload Middleware
const eventUpload = multer({
    storage: eventStorage,
    limits: {
        fileSize: 3 * 1024 * 1024, // 3MB max for event images
    },
    fileFilter: fileFilter,
}).single('image');

// Storage for Payment Proofs
const paymentStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/payments',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});

// Payment Upload Middleware
const paymentUpload = multer({
    storage: paymentStorage,
    limits: {
        fileSize: 3 * 1024 * 1024, // 3MB max for screenshot
    },
    fileFilter: fileFilter,
}).single('paymentScreenshot');

// Storage for Videos
const videoStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/videos',
        resource_type: 'video',
        allowed_formats: ['mp4', 'mov', 'webm', 'avi', 'ogg', 'mkv'],
    },
});

const videoFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('video/')) {
        cb(null, true);
    } else {
        cb(new Error('Unsupported file format. Only video files are allowed.'), false);
    }
};

// Video Upload Middleware
const videoUpload = multer({
    storage: videoStorage,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50MB max for videos
    },
    fileFilter: videoFilter,
}).single('videoFile');

// Storage for Schemes
const schemeStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ima-warangal/schemes',
        resource_type: 'auto',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
    },
});

// Scheme Upload Middleware
const schemeUpload = multer({
    storage: schemeStorage,
    limits: {
        fileSize: 3 * 1024 * 1024, // 3MB max for scheme images
    },
    fileFilter: fileFilter,
}).single('image');

module.exports = {
    userUpload,
    galleryUpload,
    staffUpload,
    carouselUpload,
    eventUpload,
    paymentUpload,
    videoUpload,
    schemeUpload,
    cloudinary,
};
