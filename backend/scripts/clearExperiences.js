import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Experience from '../src/models/Experience.js';

dotenv.config();

const clearAndRestart = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const deleted = await Experience.deleteMany({});
        console.log(`Deleted ${deleted.deletedCount} experiences.`);
        console.log('--- RESTART SUCCESSFUL ---');
        console.log('The next GET request to /api/experience will trigger the new seeding logic.');

    } catch (error) {
        console.error('Operation Failed:', error);
    } finally {
        await mongoose.disconnect();
    }
};

clearAndRestart();
