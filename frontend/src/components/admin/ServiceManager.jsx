import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Loader } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';
import Modal from '../common/Modal';
import Input from '../common/Input';
import { servicesAPI } from '../../utils/api';

const ServiceManager = ({ initialAction, onActionHandled }) => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        icon: '',
        features: [],
        status: 'active',
    });

    useEffect(() => {
        if (initialAction?.openModal) {
            openModal();
            if (onActionHandled) onActionHandled();
        }
    }, [initialAction]);
    const [newFeature, setNewFeature] = useState('');

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        try {
            const res = await servicesAPI.getAll({ status: '' });
            setServices(res.data.data);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    };

    const openModal = (item = null) => {
        setEditingItem(item);
        if (item) {
            setFormData({
                ...item,
                features: item.features || []
            });
        } else {
            setFormData({
                title: '',
                description: '',
                icon: '',
                features: [],
                status: 'active',
            });
        }
        setNewFeature('');
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingItem(null);
    };

    const handleAddFeature = (e) => {
        e.preventDefault();
        if (newFeature.trim()) {
            setFormData({
                ...formData,
                features: [...formData.features, newFeature.trim()]
            });
            setNewFeature('');
        }
    };

    const handleRemoveFeature = (index) => {
        const updatedFeatures = formData.features.filter((_, i) => i !== index);
        setFormData({ ...formData, features: updatedFeatures });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItem) {
                await servicesAPI.update(editingItem._id, formData);
            } else {
                await servicesAPI.create(formData);
            }

            fetchServices();
            closeModal();
        } catch (error) {
            console.error('Error saving service:', error);
            alert('Error saving service');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this service?')) return;
        try {
            await servicesAPI.delete(id);
            fetchServices();
        } catch (error) {
            console.error('Error deleting service:', error);
            alert('Error deleting service');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Manage Services</h2>
                <Button onClick={() => openModal()}>
                    <Plus className="w-5 h-5 mr-2" />
                    Add Service
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-primary-500" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <Card key={service._id} hover={false} className="relative group">
                            <div className="absolute top-4 right-4 z-10">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${service.status === 'active'
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-dark-500/50 text-dark-300'
                                    }`}>
                                    {service.status === 'active' ? 'Active' : 'Hidden'}
                                </span>
                            </div>

                            <div className="w-12 h-12 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 mb-4">
                                <span className="material-icons text-3xl">{service.icon || 'star'}</span>
                            </div>

                            <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                            <p className="text-dark-300 dark:text-dark-300 text-sm mb-4 line-clamp-2">
                                {service.description}
                            </p>
                            {/* Preview Features */}
                            {service.features && service.features.length > 0 && (
                                <ul className="list-disc list-inside text-xs text-dark-400 mb-4 space-y-1">
                                    {service.features.slice(0, 3).map((feature, idx) => (
                                        <li key={idx} className="truncate">{feature}</li>
                                    ))}
                                    {service.features.length > 3 && <li>+ {service.features.length - 3} more...</li>}
                                </ul>
                            )}

                            <div className="flex space-x-2 mt-auto">
                                <button
                                    onClick={() => openModal(service)}
                                    className="flex-1 py-2 px-3 rounded-lg glass-effect hover:bg-white/10 text-sm flex items-center justify-center transition-colors"
                                >
                                    <Edit2 className="w-4 h-4 mr-2" />
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(service._id)}
                                    className="p-2 rounded-lg glass-effect hover:bg-red-500/20 text-red-400 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal isOpen={modalOpen} onClose={closeModal} title={`${editingItem ? 'Edit' : 'Add'} Service`}>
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
                    <div>
                        <label className="block text-sm font-medium mb-2">Icon (Material Icons)</label>
                        <div className="flex gap-4 items-center">
                            <div className="flex-1">
                                <Input
                                    value={formData.icon}
                                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                                    placeholder="e.g. code, phone_iphone, web"
                                />
                            </div>
                            <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center border border-white/10">
                                {formData.icon ? (
                                    <span className="material-icons text-primary-500">{formData.icon}</span>
                                ) : (
                                    <span className="text-xs text-dark-500">Preview</span>
                                )}
                            </div>
                        </div>
                        <p className="text-xs text-dark-400 mt-1">
                            Pick an icon name from <a href="https://fonts.google.com/icons" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:underline">Google Fonts Icons</a>
                        </p>
                    </div>

                    {/* Features Management */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Service Features</label>
                        <div className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={newFeature}
                                onChange={(e) => setNewFeature(e.target.value)}
                                placeholder="Add a feature (e.g. 'Responsive Design')"
                                className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                                onKeyDown={(e) => e.key === 'Enter' && handleAddFeature(e)}
                            />
                            <button
                                type="button"
                                onClick={handleAddFeature}
                                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg text-white transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                            {formData.features.map((feature, index) => (
                                <div key={index} className="flex justify-between items-center bg-white/5 px-3 py-2 rounded text-sm">
                                    <span>{feature}</span>
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveFeature(index)}
                                        className="text-red-400 hover:text-red-300 p-1"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            {formData.features.length === 0 && (
                                <p className="text-xs text-dark-500 italic text-center py-2">No features added yet.</p>
                            )}
                        </div>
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
                            {editingItem ? 'Update Service' : 'Create Service'}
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

export default ServiceManager;
