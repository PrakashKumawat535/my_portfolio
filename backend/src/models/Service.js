import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Service title is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Service description is required'],
    },
    icon: {
        type: String,
    },
    features: [{
        type: String,
    }],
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

const Service = mongoose.model('Service', serviceSchema);

export default Service;
