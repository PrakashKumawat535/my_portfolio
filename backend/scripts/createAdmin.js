import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User.js';

dotenv.config();

const createAdminUser = async () => {
    try {
        // Fallback to 127.0.0.1 if env var is missing or localhost fails resolution
        const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
        console.log(`📡 Connecting to MongoDB at ${uri}...`);

        await mongoose.connect(uri);
        console.log('✅ Connected to MongoDB');

        const existingAdmin = await User.findOne({ email: 'admin@example.com' });

        if (existingAdmin) {
            console.log('⚠️  Admin user already exists');
            process.exit(0);
        }

        // Create admin user
        // Note: The User model has a pre-save hook that hashes the password automatically
        await User.create({
            name: 'Admin',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
        });

        console.log('✅ Admin user created successfully');
        console.log('📧 Email: admin@example.com');
        console.log('🔑 Password: admin123');
        console.log('⚠️  IMPORTANT: Please change the password after first login');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n💡 TROUBLESHOOTING:');
            console.log('1. Make sure MongoDB service is running.');
            console.log('   - Windows: Win+R > "services.msc" > Start "MongoDB Server"');
            console.log('2. Check provided connection string in .env');
        }
        process.exit(1);
    }
};

createAdminUser();
