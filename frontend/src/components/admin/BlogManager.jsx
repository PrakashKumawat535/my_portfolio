import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Loader, ExternalLink } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';
import Modal from '../common/Modal';
import Input from '../common/Input';
import { blogsAPI } from '../../utils/api';

const BlogManager = ({ initialAction, onActionHandled }) => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        featuredImage: '',
        content: '',
        metaTitle: '',
        metaDescription: '',
        status: 'draft',
    });

    useEffect(() => {
        if (initialAction?.openModal) {
            openModal();
            if (onActionHandled) onActionHandled();
        }
    }, [initialAction]);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        setLoading(true);
        try {
            const res = await blogsAPI.getAll({ status: '' });
            setBlogs(res.data.data);
        } catch (error) {
            console.error('Error fetching blogs:', error);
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
                title: '',
                slug: '',
                featuredImage: '',
                content: '',
                metaTitle: '',
                metaDescription: '',
                status: 'draft',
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
                await blogsAPI.update(editingItem._id, formData);
            } else {
                await blogsAPI.create(formData);
            }

            fetchBlogs();
            closeModal();
        } catch (error) {
            console.error('Error saving blog:', error);
            alert('Error saving blog: ' + (error.response?.data?.message || error.message));
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this blog post?')) return;
        try {
            await blogsAPI.delete(id);
            fetchBlogs();
        } catch (error) {
            console.error('Error deleting blog:', error);
            alert('Error deleting blog');
        }
    };

    // Auto-generate slug from title
    const handleTitleChange = (e) => {
        const title = e.target.value;
        if (!editingItem) {
            const slug = title
                .toLowerCase()
                .replace(/[^\w ]+/g, '')
                .replace(/ +/g, '-');
            setFormData(prev => ({ ...prev, title, slug }));
        } else {
            setFormData(prev => ({ ...prev, title }));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Manage Blogs</h2>
                <Button onClick={() => openModal()}>
                    <Plus className="w-5 h-5 mr-2" />
                    New Post
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-primary-500" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map((blog) => (
                        <Card key={blog._id} hover={false} className="relative group flex flex-col h-full">
                            <div className="absolute top-4 right-4 z-10">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${blog.status === 'published'
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-yellow-500/20 text-yellow-400'
                                    }`}>
                                    {blog.status === 'published' ? 'Published' : 'Draft'}
                                </span>
                            </div>

                            {blog.featuredImage && (
                                <div className="h-40 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-xl">
                                    <img
                                        src={blog.featuredImage}
                                        alt={blog.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}

                            <h3 className="font-bold text-lg mb-2">{blog.title}</h3>
                            <p className="text-xs text-dark-400 mb-4">
                                Created: {new Date(blog.createdAt).toLocaleDateString()}
                            </p>
                            <p className="text-dark-300 dark:text-dark-300 text-sm mb-4 line-clamp-3">
                                {blog.metaDescription || 'No description'}
                            </p>

                            <div className="flex space-x-2 mt-auto">
                                <button
                                    onClick={() => openModal(blog)}
                                    className="flex-1 py-2 px-3 rounded-lg glass-effect hover:bg-white/10 text-sm flex items-center justify-center transition-colors"
                                >
                                    <Edit2 className="w-4 h-4 mr-2" />
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(blog._id)}
                                    className="p-2 rounded-lg glass-effect hover:bg-red-500/20 text-red-400 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal isOpen={modalOpen} onClose={closeModal} title={`${editingItem ? 'Edit' : 'New'} Blog Post`}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Title"
                        value={formData.title}
                        onChange={handleTitleChange}
                        required
                    />
                    <Input
                        label="Slug"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        required
                    />
                    <Input
                        label="Featured Image URL"
                        value={formData.featuredImage}
                        onChange={(e) => setFormData({ ...formData, featuredImage: e.target.value })}
                    />

                    <div>
                        <label className="block text-sm font-medium mb-2">Content</label>
                        <textarea
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[200px]"
                            placeholder="Write your blog content here... (Markdown supported)"
                            required
                        />
                        <p className="text-xs text-dark-400 mt-1">
                            Use Markdown for formatting.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Meta Title (SEO)"
                            value={formData.metaTitle}
                            onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                        />
                        <Input
                            label="Meta Description (SEO)"
                            value={formData.metaDescription}
                            onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <div className="flex space-x-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    value="draft"
                                    checked={formData.status === 'draft'}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="text-yellow-500 focus:ring-yellow-500"
                                />
                                <span className="text-yellow-400">Draft</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    value="published"
                                    checked={formData.status === 'published'}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="text-green-500 focus:ring-green-500"
                                />
                                <span className="text-green-400">Published</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            {editingItem ? 'Update Post' : 'Create Post'}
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

export default BlogManager;
