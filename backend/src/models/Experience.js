import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: [true, 'Company name is required'],
        trim: true,
    },
    role: {
        type: String,
        required: [true, 'Role is required'],
        trim: true,
    },
    duration: {
        type: String,
        required: [true, 'Duration is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Experience = mongoose.model('Experience', experienceSchema);

export default Experience;
