import Experience from '../models/Experience.js';

// @desc    Get all experiences
// @route   GET /api/experience
// @access  Public
export const getExperiences = async (req, res) => {
    try {
        // Sort by createdAt (newest first)
        const experiences = await Experience.find().sort({ createdAt: -1 });

        // Auto-seed default data if empty (for demonstration/bootstrapping)
        if (experiences.length === 0) {
            const defaults = [
                {
                    companyName: 'Forever',
                    role: 'Frontend Developer',
                    duration: '2022 – Present',
                    description: 'Worked on UI, animations, and responsive layouts.',
                },
                {
                    companyName: 'Tester',
                    role: 'QA Engineer',
                    duration: '2021 – 2022',
                    description: 'Tested web applications and reported bugs.',
                },
                {
                    companyName: 'Test Default',
                    role: 'Intern',
                    duration: '2020 – 2021',
                    description: 'Learned full stack development fundamentals.',
                }
            ];
            await Experience.insertMany(defaults);
            const seeded = await Experience.find().sort({ createdAt: -1 });
            return res.json({
                success: true,
                count: seeded.length,
                data: seeded,
            });
        }

        res.json({
            success: true,
            count: experiences.length,
            data: experiences,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Create new experience
// @route   POST /api/experience
// @access  Private
export const createExperience = async (req, res) => {
    try {
        const { companyName, role, duration, description } = req.body;

        const experience = await Experience.create({
            companyName,
            role,
            duration,
            description
        });

        res.status(201).json({
            success: true,
            data: experience,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Update experience
// @route   PUT /api/experience/:id
// @access  Private
export const updateExperience = async (req, res) => {
    try {
        let experience = await Experience.findById(req.params.id);

        if (!experience) {
            return res.status(404).json({
                success: false,
                message: 'Experience not found',
            });
        }

        experience = await Experience.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.json({
            success: true,
            data: experience,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Delete experience
// @route   DELETE /api/experience/:id
// @access  Private
export const deleteExperience = async (req, res) => {
    try {
        const experience = await Experience.findById(req.params.id);

        if (!experience) {
            return res.status(404).json({
                success: false,
                message: 'Experience not found',
            });
        }

        await experience.deleteOne();

        res.json({
            success: true,
            data: {},
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
