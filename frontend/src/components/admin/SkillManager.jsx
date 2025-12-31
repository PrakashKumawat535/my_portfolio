import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Loader } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';
import Modal from '../common/Modal';
import Input from '../common/Input';
import { skillsAPI } from '../../utils/api';

const SkillManager = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        category: 'frontend',
        proficiency: 75,
        icon: '',
    });

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        setLoading(true);
        try {
            const res = await skillsAPI.getAll();
            setSkills(res.data.data);
        } catch (error) {
            console.error('Error fetching skills:', error);
        } finally {
            setLoading(false);
        }
    };

    const openModal = (item = null) => {
        setEditingItem(item);
        if (item) {
            setFormData(item);
        } else {
            setFormData({
                name: '',
                category: 'frontend',
                proficiency: 75,
                icon: '',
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
            if (editingItem) {
                await skillsAPI.update(editingItem._id, formData);
            } else {
                await skillsAPI.create(formData);
            }

            fetchSkills();
            closeModal();
        } catch (error) {
            console.error('Error saving skill:', error);
            alert('Error saving skill');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this skill?')) return;
        try {
            await skillsAPI.delete(id);
            fetchSkills();
        } catch (error) {
            console.error('Error deleting skill:', error);
            alert('Error deleting skill');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Manage Skills</h2>
                <Button onClick={() => openModal()}>
                    <Plus className="w-5 h-5 mr-2" />
                    Add Skill
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-primary-500" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {skills.map((skill) => (
                        <Card key={skill._id} hover={false}>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold">{skill.name}</h3>
                                <span className="text-primary-400 text-sm">
                                    {skill.proficiency}%
                                </span>
                            </div>
                            <div className="w-full bg-dark-800 rounded-full h-2 mb-4">
                                <div
                                    style={{ width: `${skill.proficiency}%` }}
                                    className="h-full bg-primary-500 rounded-full"
                                />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-dark-400 dark:text-dark-400 capitalize">
                                    {skill.category}
                                </span>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => openModal(skill)}
                                        className="p-2 rounded-lg glass-effect hover:bg-white/10"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(skill._id)}
                                        className="p-2 rounded-lg glass-effect hover:bg-red-500/20"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-400" />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal isOpen={modalOpen} onClose={closeModal} title={`${editingItem ? 'Edit' : 'Add'} Skill`}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Skill Name"
                        value={formData.name || ''}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <div>
                        <label className="block text-sm font-medium mb-2">Category</label>
                        <select
                            value={formData.category || 'frontend'}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="frontend">Frontend</option>
                            <option value="backend">Backend</option>
                            <option value="database">Database</option>
                            <option value="tools">Tools</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <Input
                        label="Proficiency (%)"
                        type="number"
                        min="0"
                        max="100"
                        value={formData.proficiency || 75}
                        onChange={(e) => setFormData({ ...formData, proficiency: parseInt(e.target.value) })}
                        required
                    />
                    <Input
                        label="Icon Class/URL (Optional)"
                        value={formData.icon || ''}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    />

                    <div className="flex space-x-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            {editingItem ? 'Update' : 'Create'}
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

export default SkillManager;
