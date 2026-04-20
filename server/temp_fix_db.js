const mongoose = require('mongoose');
require('dotenv').config();

const fixDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB.');

        const db = mongoose.connection.db;
        const collection = db.collection('members');

        // Check current indexes
        const indexes = await collection.indexes();
        console.log('Current Indexes:', JSON.stringify(indexes, null, 2));

        const targetIndex = 'membershipId_1';
        const exists = indexes.some(idx => idx.name === targetIndex);

        if (exists) {
            console.log(`Dropping index: ${targetIndex}...`);
            await collection.dropIndex(targetIndex);
            console.log('Index dropped successfully.');
        } else {
            console.log('Target index not found.');
        }

        process.exit(0);
    } catch (err) {
        console.error('Error fixing database:', err);
        process.exit(1);
    }
};

fixDatabase();
