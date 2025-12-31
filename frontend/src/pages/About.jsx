import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import { skillsAPI, experienceAPI } from '../utils/api';

const About = () => {
    const [skills, setSkills] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [skillsRes, expRes] = await Promise.all([
                    skillsAPI.getAll(),
                    experienceAPI.getAll()
                ]);
                setSkills(skillsRes.data.data);
                setExperiences(expRes.data.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {});

    return (
        <div className="min-h-screen pt-24 md:pt-28">
            {/* About Section */}
            <section className="section-padding">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-6">
                            About <span className="text-gradient">Me</span>
                        </h1>
                        <div className="space-y-4 text-base md:text-lg text-theme-secondary">
                            <p>
                                Hi! I'm a passionate full-stack developer with expertise in building modern web applications.
                                I love creating seamless digital experiences that combine beautiful design with robust functionality.
                            </p>
                            <p>
                                With years of experience in the industry, I've worked on diverse projects ranging from
                                enterprise applications to innovative startups. My focus is on writing clean, maintainable
                                code while delivering exceptional user experiences.
                            </p>
                            <p>
                                When I'm not coding, you can find me exploring new technologies, contributing to open-source
                                projects, or sharing knowledge with the developer community.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="section-padding bg-gradient-radial">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10 md:mb-12"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mb-4">
                            Skills & Expertise
                        </h2>
                        <p className="text-theme-secondary max-w-2xl mx-auto">
                            Technologies and tools I work with
                        </p>
                    </motion.div>

                    {loading ? (
                        <div className="flex justify-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: 'rgb(var(--color-primary))' }}></div>
                        </div>
                    ) : (
                        <div className="space-y-8 max-w-4xl mx-auto">
                            {Object.entries(groupedSkills).map(([category, categorySkills], index) => (
                                <motion.div
                                    key={category}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <h3 className="text-lg md:text-xl font-semibold mb-4 capitalize">{category}</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {categorySkills.map((skill) => (
                                            <Card key={skill._id} hover={false}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="font-medium">{skill.name}</span>
                                                    <span style={{ color: 'rgb(var(--color-primary))' }}>{skill.proficiency}%</span>
                                                </div>
                                                <div className="w-full rounded-full h-2 overflow-hidden" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${skill.proficiency}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1, delay: 0.2 }}
                                                        className="h-full rounded-full"
                                                        style={{ background: 'linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))' }}
                                                    />
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Experience Timeline */}
            <section className="section-padding">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10 md:mb-12"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mb-4">
                            Experience
                        </h2>
                        <p className="text-theme-secondary max-w-2xl mx-auto">
                            My professional journey
                        </p>
                    </motion.div>

                    <div className="max-w-3xl mx-auto">
                        {loading ? (
                            <div className="flex justify-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: 'rgb(var(--color-primary))' }}></div>
                            </div>
                        ) : (
                            experiences.map((item, index) => (
                                <motion.div
                                    key={item._id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-8 pb-12 last:pb-0"
                                    style={{ borderLeft: '2px solid rgb(var(--color-primary) / 0.3)' }}
                                >
                                    {/* Timeline dot */}
                                    <div
                                        className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full glow-effect"
                                        style={{ backgroundColor: 'rgb(var(--color-primary))' }}
                                    />

                                    <div className="floating-card relative hover:scale-[1.02] transition-transform duration-300">
                                        <span style={{ color: 'rgb(var(--color-primary))' }} className="text-sm font-semibold">{item.duration}</span>
                                        <h3 className="text-lg md:text-xl font-bold mt-2">{item.role}</h3>
                                        <p className="text-theme-secondary mt-1">{item.companyName}</p>
                                        <p className="text-theme-muted mt-3 text-sm md:text-base whitespace-pre-wrap">{item.description}</p>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
