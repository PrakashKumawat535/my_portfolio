import { useState, useEffect } from 'react';
import { Trash2, Loader } from 'lucide-react';
import Card from '../common/Card';
import { contactAPI } from '../../utils/api';

const ContactManager = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState('unread'); // 'unread' or 'all'

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        setLoading(true);
        try {
            const res = await contactAPI.getAll();
            setContacts(res.data.data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this message?')) return;
        try {
            await contactAPI.delete(id);
            setContacts(prev => prev.filter(c => c._id !== id));
        } catch (error) {
            console.error('Error deleting message:', error);
            alert('Error deleting message');
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            // Optimistic update
            setContacts(prev => prev.map(c =>
                c._id === id ? { ...c, isRead: true, status: 'read' } : c
            ));

            await contactAPI.markAsRead(id);
            // No need to re-fetch if optimistic update works
        } catch (error) {
            console.error('Error marking as read:', error);
            // Revert on error would be ideal, but for now simple log
            fetchContacts(); // Fallback to re-fetch
        }
    };

    const filteredContacts = contacts.filter(contact => {
        if (filter === 'unread') return !contact.isRead;
        return true;
    });

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-2xl font-bold">Contact Messages</h2>

                {/* Tabs */}
                <div className="flex bg-white dark:bg-white/5 p-1 rounded-lg border border-gray-200 dark:border-white/10">
                    <button
                        onClick={() => setFilter('unread')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === 'unread'
                                ? 'bg-primary-500 text-white shadow-sm'
                                : 'text-gray-600 dark:text-dark-300 hover:text-primary-500'
                            }`}
                    >
                        Unread
                    </button>
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === 'all'
                                ? 'bg-primary-500 text-white shadow-sm'
                                : 'text-gray-600 dark:text-dark-300 hover:text-primary-500'
                            }`}
                    >
                        All Messages
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-primary-500" />
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredContacts.length === 0 && (
                        <div className="text-center py-12 bg-white dark:bg-white/5 rounded-xl border border-dashed border-gray-300 dark:border-white/10">
                            <p className="text-dark-400">No {filter} messages found.</p>
                        </div>
                    )}
                    {filteredContacts.map((contact) => (
                        <Card key={contact._id} hover={false}>
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg">{contact.name}</h3>
                                        {!contact.isRead && (
                                            <span className="inline-block w-2 h-2 rounded-full bg-primary-500"></span>
                                        )}
                                    </div>
                                    <p className="text-sm text-dark-400 dark:text-dark-400">
                                        {contact.email}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-dark-500 dark:text-dark-500">
                                        {new Date(contact.createdAt).toLocaleDateString()} {new Date(contact.createdAt).toLocaleTimeString()}
                                    </span>

                                    {!contact.isRead && (
                                        <button
                                            onClick={() => handleMarkAsRead(contact._id)}
                                            className="px-3 py-1.5 text-xs font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-sm whitespace-nowrap"
                                        >
                                            Mark as Read
                                        </button>
                                    )}

                                    <button
                                        onClick={() => handleDelete(contact._id)}
                                        className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                                        title="Delete Message"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {contact.subject && (
                                <div className="mb-3 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5">
                                    <span className="text-xs font-bold text-dark-400 uppercase tracking-wider">Subject</span>
                                    <p className="font-medium">{contact.subject}</p>
                                </div>
                            )}

                            <p className="text-dark-300 dark:text-dark-300 text-sm leading-relaxed whitespace-pre-wrap">
                                {contact.message}
                            </p>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ContactManager;
