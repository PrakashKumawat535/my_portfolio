import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import { servicesAPI } from '../utils/api';
import { Link } from 'react-router-dom';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const response = await servicesAPI.getAll({ status: 'active' });
            setServices(response.data.data);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 md:pt-28">
            <section className="section-padding">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-10 md:mb-12"
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-4 md:mb-6">
                            My <span className="text-gradient">Services</span>
                        </h1>
                        <p className="text-theme-secondary max-w-2xl mx-auto text-base md:text-lg">
                            Specialized services to bring your ideas to life
                        </p>
                    </motion.div>

                    {/* Services Grid */}
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: 'rgb(var(--color-primary))' }}></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
                            {services.map((service) => (
                                <Card key={service._id}>
                                    <div className="flex items-start gap-4">
                                        {/* Icon */}
                                        <div className="flex-shrink-0">
                                            <div
                                                className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center"
                                                style={{ backgroundColor: 'rgb(var(--color-primary) / 0.1)' }}
                                            >
                                                <span className="material-icons text-2xl md:text-3xl" style={{ color: 'rgb(var(--color-primary))' }}>
                                                    {service.icon || 'star'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <h3 className="text-xl md:text-2xl font-bold mb-2">{service.title}</h3>
                                            <p className="text-theme-secondary mb-4 text-sm md:text-base">
                                                {service.description}
                                            </p>

                                            {/* Features */}
                                            {service.features && service.features.length > 0 && (
                                                <ul className="space-y-2">
                                                    {service.features.map((feature, i) => (
                                                        <li
                                                            key={i}
                                                            className="flex items-center text-theme-muted text-sm"
                                                        >
                                                            <span
                                                                className="w-1.5 h-1.5 rounded-full mr-2"
                                                                style={{ backgroundColor: 'rgb(var(--color-primary))' }}
                                                            />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            ))}
                            {services.length === 0 && (
                                <div className="col-span-1 md:col-span-2 text-center py-12 text-theme-secondary">
                                    No services found.
                                </div>
                            )}
                        </div>
                    )}

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-12 md:mt-16 text-center"
                    >
                        <div className="floating-card max-w-3xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start a Project?</h2>
                            <p className="text-theme-secondary mb-6">
                                Let's discuss how I can help bring your vision to life
                            </p>
                            <Link to="/contact" className="btn-primary inline-block">
                                Get in Touch
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Services;
