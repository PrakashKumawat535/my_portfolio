import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Project title is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Project description is required'],
    },
    longDescription: {
        type: String,
    },
    techStack: [{
        type: String,
        required: true,
    }],
    category: {
        type: String,
        enum: ['web', 'mobile', 'fullstack', 'backend', 'frontend', 'other'],
        default: 'web',
    },
    featured: {
        type: Boolean,
        default: false,
    },
    images: [{
        type: String,
    }],
    thumbnail: {
        type: String,
    },
    liveUrl: {
        type: String,
    },
    githubUrl: {
        type: String,
    },
    completedDate: {
        type: Date,
        default: Date.now,
    },
    order: {
        type: Number,
        default: 0,
    },
    status: {
        type: String,
        enum: ['active', 'hidden'],
        default: 'active',
    },
}, {
    timestamps: true,
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
