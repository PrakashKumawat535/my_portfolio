import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Skill name is required'],
        trim: true,
    },
    category: {
        type: String,
        required: [true, 'Skill category is required'],
        enum: ['frontend', 'backend', 'database', 'tools', 'other'],
    },
    proficiency: {
        type: Number,
        min: 0,
        max: 100,
        default: 75,
    },
    icon: {
        type: String,
    },
    order: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});

const Skill = mongoose.model('Skill', skillSchema);

export default Skill;
