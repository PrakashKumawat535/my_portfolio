import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Briefcase, Calendar, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../common/Card';
import { experienceAPI } from '../../utils/api';

const ExperienceManager = () => {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExp, setEditingExp] = useState(null);
    const [formData, setFormData] = useState({
        companyName: '',
        role: '',
        duration: '',
        description: ''
    });

    useEffect(() => {
        fetchExperiences();
    }, []);

    const fetchExperiences = async () => {
        setLoading(true);
        try {
            const res = await experienceAPI.getAll();
            setExperiences(res.data.data);
        } catch (error) {
            console.error('Error fetching experiences:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingExp) {
                await experienceAPI.update(editingExp._id, formData);
            } else {
                await experienceAPI.create(formData);
            }
            fetchExperiences();
            closeModal();
        } catch (error) {
            console.error('Error saving experience:', error);
            alert('Error saving experience');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this experience?')) return;
        try {
            await experienceAPI.delete(id);
            // Optimistic update
            setExperiences(prev => prev.filter(exp => exp._id !== id));
        } catch (error) {
            console.error('Error deleting experience:', error);
            alert('Error deleting experience');
        }
    };

    const openModal = (exp = null) => {
        if (exp) {
            setEditingExp(exp);
            setFormData({
                companyName: exp.companyName,
                role: exp.role,
                duration: exp.duration,
                description: exp.description
            });
        } else {
            setEditingExp(null);
            setFormData({
                companyName: '',
                role: '',
                duration: '',
                description: ''
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingExp(null);
        setFormData({
            companyName: '',
            role: '',
            duration: '',
            description: ''
        });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Experience</h2>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Experience</span>
                </button>
            </div>

            <div className="grid gap-4">
                <AnimatePresence mode="popLayout">
                    {experiences.map((exp) => (
                        <motion.div
                            key={exp._id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card hover={false} className="relative">
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <h3 className="font-bold text-lg">{exp.role}</h3>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-dark-400 dark:text-dark-400 mb-4">
                                            <div className="flex items-center gap-1.5">
                                                <Building2 className="w-4 h-4" />
                                                <span>{exp.companyName}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-4 h-4" />
                                                <span>{exp.duration}</span>
                                            </div>
                                        </div>
                                        <p className="text-dark-300 dark:text-dark-300 whitespace-pre-wrap leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>

                                    <div className="flex md:flex-col gap-2 justify-start md:justify-center border-t md:border-t-0 md:border-l border-gray-100 dark:border-white/10 pt-4 md:pt-0 md:pl-4 mt-4 md:mt-0">
                                        <button
                                            onClick={() => openModal(exp)}
                                            className="p-2 rounded-lg text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-colors"
                                            title="Edit"
                                        >
                                            <Pencil className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(exp._id)}
                                            className="p-2 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-scale-in">
                        <div className="p-6 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
                            <h3 className="text-xl font-bold">
                                {editingExp ? 'Edit Experience' : 'Add Experience'}
                            </h3>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                                <span className="text-2xl">×</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Role / Job Title</label>
                                <input
                                    type="text"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Company Name</label>
                                <input
                                    type="text"
                                    value={formData.companyName}
                                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Duration</label>
                                <input
                                    type="text"
                                    value={formData.duration}
                                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                    placeholder="e.g. 2020 - Present"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows="4"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                                    required
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/20"
                                >
                                    {editingExp ? 'Update Experience' : 'Add Experience'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExperienceManager;
