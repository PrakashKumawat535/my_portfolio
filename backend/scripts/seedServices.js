
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Service from '../src/models/Service.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const defaultServices = [
    {
        title: 'Web Development',
        description: 'Building responsive, modern websites with latest technologies',
        icon: 'code',
        features: [
            'Responsive Design',
            'Modern Frameworks',
            'Performance Optimization',
            'SEO Friendly',
        ],
        status: 'active',
        order: 1
    },
    {
        title: 'Full-Stack Development',
        description: 'End-to-end application development with robust architecture',
        icon: 'dataset',
        features: [
            'Custom API Development',
            'Database Design',
            'Authentication & Security',
            'Cloud Deployment',
        ],
        status: 'active',
        order: 2
    },
    {
        title: 'API Integration',
        description: 'Seamless integration of third-party services and APIs',
        icon: 'electric_bolt',
        features: [
            'REST & GraphQL APIs',
            'Payment Gateways',
            'Social Media Integration',
            'Real-time Features',
        ],
        status: 'active',
        order: 3
    },
    {
        title: 'UI/UX Consulting',
        description: 'Creating beautiful and intuitive user experiences',
        icon: 'palette',
        features: [
            'User Research',
            'Wireframing & Prototyping',
            'Design Systems',
            'Usability Testing',
        ],
        status: 'active',
        order: 4
    },
];

const seedServices = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if services already exist to avoid duplicates if run multiple times
        // actually for this "fix", we might want to clear existing ones or just upsert.
        // Let's clear for now to ensure a clean state as requested "Default Services are getting deleted" fix is to HAVE them.
        await Service.deleteMany({});
        console.log('Cleared existing services');

        await Service.insertMany(defaultServices);
        console.log('Default services seeded successfully');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding services:', error);
        process.exit(1);
    }
};

seedServices();
