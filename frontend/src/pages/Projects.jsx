import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import { projectsAPI } from '../utils/api';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProject, setSelectedProject] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await projectsAPI.getAll({ status: 'active' });
            setProjects(response.data.data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const categories = ['all', 'web', 'fullstack', 'mobile', 'backend', 'frontend'];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter);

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
                            My <span className="text-gradient">Projects</span>
                        </h1>
                        <p className="text-theme-secondary max-w-2xl mx-auto text-base md:text-lg">
                            A collection of projects I've worked on, showcasing my skills and expertise
                        </p>
                    </motion.div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-4 md:px-6 py-2 rounded-lg font-medium transition-all capitalize text-sm md:text-base ${filter === category
                                    ? 'btn-primary'
                                    : 'glass-effect hover:scale-105'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: 'rgb(var(--color-primary))' }}></div>
                        </div>
                    ) : filteredProjects.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-theme-secondary text-lg">No projects found</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {filteredProjects.map((project) => (
                                <Card key={project._id}>
                                    {/* Project Image */}
                                    {project.thumbnail && (
                                        <div className="mb-4 rounded-lg overflow-hidden h-40 md:h-48" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                                            <img
                                                src={project.thumbnail}
                                                alt={project.title}
                                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                    )}

                                    {/* Project Info */}
                                    <h3 className="text-lg md:text-xl font-bold mb-2">{project.title}</h3>
                                    <p className="text-theme-secondary mb-4 line-clamp-2 text-sm md:text-base">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.techStack.slice(0, 3).map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-2 md:px-3 py-1 text-xs rounded-full"
                                                style={{
                                                    backgroundColor: 'rgb(var(--color-primary) / 0.15)',
                                                    color: 'rgb(var(--color-primary))'
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.techStack.length > 3 && (
                                            <span
                                                className="px-2 md:px-3 py-1 text-xs rounded-full"
                                                style={{
                                                    backgroundColor: 'rgb(var(--color-primary) / 0.15)',
                                                    color: 'rgb(var(--color-primary))'
                                                }}
                                            >
                                                +{project.techStack.length - 3}
                                            </span>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 md:gap-3">
                                        <button
                                            onClick={() => setSelectedProject(project)}
                                            className="flex-1 py-2 rounded-lg glass-effect hover:scale-[1.02] transition-all text-sm md:text-base"
                                        >
                                            View Details
                                        </button>
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-lg glass-effect hover:scale-105 transition-all"
                                            >
                                                <ExternalLink className="w-5 h-5" />
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-lg glass-effect hover:scale-105 transition-all"
                                            >
                                                <Github className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Project Detail Modal */}
            <Modal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                title={selectedProject?.title}
            >
                {selectedProject && (
                    <div>
                        {selectedProject.images && selectedProject.images.length > 0 && (
                            <div className="mb-6 rounded-lg overflow-hidden">
                                <img
                                    src={selectedProject.images[0]}
                                    alt={selectedProject.title}
                                    className="w-full h-48 md:h-64 object-cover"
                                />
                            </div>
                        )}

                        <p className="text-theme-secondary mb-6 text-sm md:text-base">
                            {selectedProject.longDescription || selectedProject.description}
                        </p>

                        <div className="mb-6">
                            <h4 className="font-semibold mb-3">Tech Stack:</h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.techStack.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-3 md:px-4 py-2 rounded-lg text-sm"
                                        style={{
                                            backgroundColor: 'rgb(var(--color-primary) / 0.15)',
                                            color: 'rgb(var(--color-primary))'
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            {selectedProject.liveUrl && (
                                <a
                                    href={selectedProject.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 py-3 px-6 btn-primary text-center inline-flex items-center justify-center gap-2"
                                >
                                    <ExternalLink className="w-5 h-5" />
                                    Live Demo
                                </a>
                            )}
                            {selectedProject.githubUrl && (
                                <a
                                    href={selectedProject.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 py-3 px-6 btn-secondary text-center inline-flex items-center justify-center gap-2"
                                >
                                    <Github className="w-5 h-5" />
                                    GitHub
                                </a>
                            )}
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Projects;
