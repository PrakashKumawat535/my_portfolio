import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Sparkles, Zap } from 'lucide-react';
import Button from '../components/common/Button';

const Home = () => {
    return (
        <div className="flex-1 flex flex-col">
            {/* Hero Section - Fixed layout with proper spacing */}
            <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-10">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-animated-gradient"></div>

                {/* Floating Elements - Decorative Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[20%] left-[10%] w-16 h-16 md:w-24 md:h-24 rounded-full bg-[rgb(var(--color-primary))] opacity-20 blur-xl"
                    />
                    <motion.div
                        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-[20%] right-[10%] w-20 h-20 md:w-32 md:h-32 rounded-full bg-purple-500 opacity-20 blur-xl"
                    />
                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[40%] right-[20%] w-12 h-12 md:w-20 md:h-20 rounded-full bg-indigo-500 opacity-15 blur-xl"
                    />
                </div>

                {/* Hero Content */}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6 md:mb-8"
                        >
                            <Sparkles className="w-4 h-4" style={{ color: 'rgb(var(--color-primary))' }} />
                            <span className="text-sm font-medium text-theme-secondary">Full-Stack Developer</span>
                        </motion.div>

                        {/* Main Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight mb-4 md:mb-6"
                        >
                            Building Digital
                            <br />
                            <span className="text-gradient">Experiences</span>
                        </motion.h1>

                        {/* Subheading */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-base sm:text-lg md:text-xl lg:text-2xl text-theme-secondary mb-6 md:mb-8 max-w-2xl mx-auto px-4"
                        >
                            Crafting modern, scalable, and user-centric web applications with cutting-edge technologies
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link to="/projects">
                                <Button variant="primary" className="group w-full sm:w-auto">
                                    View Projects
                                    <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link to="/contact">
                                <Button variant="secondary" className="w-full sm:w-auto">
                                    Contact Me
                                </Button>
                            </Link>
                        </motion.div>

                        {/* Scroll Indicator */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="mt-12 md:mt-16 lg:mt-20"
                        >
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-6 h-10 mx-auto border-2 rounded-full p-1"
                                style={{ borderColor: 'rgb(var(--color-primary))' }}
                            >
                                <div
                                    className="w-1 h-3 rounded-full mx-auto"
                                    style={{ backgroundColor: 'rgb(var(--color-primary))' }}
                                />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="section-padding bg-theme-secondary">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10 md:mb-12"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mb-4">
                            What I Do
                        </h2>
                        <p className="text-theme-secondary max-w-2xl mx-auto px-4">
                            Specialized in creating exceptional digital solutions
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
                        {[
                            {
                                icon: Code,
                                title: 'Full-Stack Development',
                                description: 'Building end-to-end web applications with modern frameworks and technologies',
                            },
                            {
                                icon: Sparkles,
                                title: 'UI/UX Design',
                                description: 'Creating beautiful, intuitive interfaces with focus on user experience',
                            },
                            {
                                icon: Zap,
                                title: 'API Integration',
                                description: 'Seamless integration of third-party services and custom APIs',
                            },
                        ].map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="floating-card text-center group"
                                >
                                    <div
                                        className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                                        style={{ backgroundColor: 'rgb(var(--color-primary) / 0.1)' }}
                                    >
                                        <Icon className="w-7 h-7 md:w-8 md:h-8" style={{ color: 'rgb(var(--color-primary))' }} />
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold mb-2">{service.title}</h3>
                                    <p className="text-theme-secondary text-sm md:text-base">{service.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
