import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Loader } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';
import Modal from '../common/Modal';
import Input from '../common/Input';
import { projectsAPI } from '../../utils/api';

const ProjectManager = ({ initialAction, onActionHandled }) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        techStack: '',
        liveUrl: '',
        githubUrl: '',
        status: 'active',
    });

    useEffect(() => {
        if (initialAction?.openModal) {
            openModal();
            if (onActionHandled) onActionHandled();
        }
    }, [initialAction]);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const res = await projectsAPI.getAll({ status: '' }); // Get all
            setProjects(res.data.data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const openModal = (item = null) => {
        setEditingItem(item);
        if (item) {
            setFormData({
                ...item,
                techStack: Array.isArray(item.techStack) ? item.techStack.join(', ') : item.techStack,
            });
        } else {
            setFormData({
                title: '',
                description: '',
                techStack: '',
                liveUrl: '',
                githubUrl: '',
                status: 'active',
            });
        }
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingItem(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = {
                ...formData,
                techStack: typeof formData.techStack === 'string'
                    ? formData.techStack.split(',').map(t => t.trim())
                    : formData.techStack,
            };

            if (editingItem) {
                await projectsAPI.update(editingItem._id, data);
            } else {
                await projectsAPI.create(data);
            }

            fetchProjects();
            closeModal();
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Error saving project');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this project?')) return;
        try {
            await projectsAPI.delete(id);
            fetchProjects();
        } catch (error) {
            console.error('Error deleting project:', error);
            alert('Error deleting project');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Manage Projects</h2>
                <Button onClick={() => openModal()}>
                    <Plus className="w-5 h-5 mr-2" />
                    Add Project
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-primary-500" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Card key={project._id} hover={false} className="relative group">
                            <div className="absolute top-4 right-4 z-10">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${project.status === 'active'
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-dark-500/50 text-dark-300'
                                    }`}>
                                    {project.status === 'active' ? 'Active' : 'Hidden'}
                                </span>
                            </div>

                            <h3 className="font-bold text-lg mb-2 pr-12">{project.title}</h3>
                            <p className="text-dark-300 dark:text-dark-300 text-sm mb-4 line-clamp-2">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1 mb-4">
                                {project.techStack.slice(0, 3).map((tech, i) => (
                                    <span key={i} className="px-2 py-1 text-xs rounded bg-primary-500/20 text-primary-400">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex space-x-2 mt-auto">
                                <button
                                    onClick={() => openModal(project)}
                                    className="flex-1 py-2 px-3 rounded-lg glass-effect hover:bg-white/10 text-sm flex items-center justify-center transition-colors"
                                >
                                    <Edit2 className="w-4 h-4 mr-2" />
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(project._id)}
                                    className="p-2 rounded-lg glass-effect hover:bg-red-500/20 text-red-400 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal isOpen={modalOpen} onClose={closeModal} title={`${editingItem ? 'Edit' : 'Add'} Project`}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                    <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            rows={3}
                            required
                        />
                    </div>
                    <Input
                        label="Tech Stack (comma-separated)"
                        value={formData.techStack}
                        onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                        placeholder="React, Node.js, MongoDB"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Live URL"
                            value={formData.liveUrl}
                            onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                        />
                        <Input
                            label="GitHub URL"
                            value={formData.githubUrl}
                            onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <div className="flex space-x-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    value="active"
                                    checked={formData.status === 'active'}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="text-primary-500 focus:ring-primary-500"
                                />
                                <span>Active</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    value="hidden"
                                    checked={formData.status === 'hidden'}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="text-primary-500 focus:ring-primary-500"
                                />
                                <span>Hidden</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            {editingItem ? 'Update Project' : 'Create Project'}
                        </Button>
                        <Button type="button" variant="secondary" onClick={closeModal}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ProjectManager;
