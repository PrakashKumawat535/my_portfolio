import { useState, useEffect } from 'react';
import {
    FolderKanban,
    Award,
    Mail,
    Briefcase,
    FileText,
    TrendingUp,
    Users
} from 'lucide-react';
import Card from '../common/Card';
import { projectsAPI, servicesAPI, blogsAPI, skillsAPI, contactAPI } from '../../utils/api';

const DashboardHome = ({ onQuickAction }) => {
    const [stats, setStats] = useState({
        projects: 0,
        services: 0,
        blogs: 0,
        skills: 0,
        messages: 0,
        unreadMessages: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [projects, services, blogs, skills, messages] = await Promise.all([
                    projectsAPI.getAll({ status: '' }),
                    servicesAPI.getAll({ status: '' }),
                    blogsAPI.getAll({ status: '' }),
                    skillsAPI.getAll(),
                    contactAPI.getAll()
                ]);

                setStats({
                    projects: projects.data.count || projects.data.data.length,
                    services: services.data.count || services.data.data.length,
                    blogs: blogs.data.count || blogs.data.data.length,
                    skills: skills.data.count || skills.data.data.length,
                    messages: messages.data.count || messages.data.data.length,
                    unreadMessages: messages.data.data.filter(m => !m.isRead).length
                });
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Projects', value: stats.projects, icon: FolderKanban, color: 'text-blue-500 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-500/10' },
        { label: 'Services', value: stats.services, icon: Briefcase, color: 'text-purple-500 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-500/10' },
        { label: 'Blog Posts', value: stats.blogs, icon: FileText, color: 'text-pink-500 dark:text-pink-400', bg: 'bg-pink-100 dark:bg-pink-500/10' },
        { label: 'Skills', value: stats.skills, icon: Award, color: 'text-yellow-500 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-500/10' },
        { label: 'Total Messages', value: stats.messages, icon: Mail, color: 'text-green-500 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-500/10' },
        { label: 'Unread Messages', value: stats.unreadMessages, icon: Mail, color: 'text-red-500 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-500/10' },
    ];

    if (loading) {
        return <div className="animate-pulse flex space-x-4"><div className="h-10 w-full bg-gray-200 dark:bg-white/5 rounded"></div></div>;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-dark-900 dark:text-white">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index} hover={true}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 dark:text-dark-400 text-sm mb-1">{stat.label}</p>
                                    <h3 className="text-3xl font-bold text-dark-900 dark:text-white">{stat.value}</h3>
                                </div>
                                <div className={`p-3 rounded-lg ${stat.bg}`}>
                                    <Icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            <div className="mt-8">
                <h3 className="text-xl font-bold mb-4 text-dark-900 dark:text-white">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                        onClick={() => onQuickAction && onQuickAction('blogs', { openModal: true })}
                        className="p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-left shadow-sm"
                    >
                        <span className="block font-bold mb-1 text-dark-900 dark:text-white">Write New Blog</span>
                        <span className="text-sm text-gray-500 dark:text-dark-400">Create a new article for your blog</span>
                    </button>
                    <button
                        onClick={() => onQuickAction && onQuickAction('projects', { openModal: true })}
                        className="p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-left shadow-sm"
                    >
                        <span className="block font-bold mb-1 text-dark-900 dark:text-white">Add Project</span>
                        <span className="text-sm text-gray-500 dark:text-dark-400">Showcase a new project</span>
                    </button>
                    <button
                        onClick={() => onQuickAction && onQuickAction('services', { openModal: true })}
                        className="p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-left shadow-sm"
                    >
                        <span className="block font-bold mb-1 text-dark-900 dark:text-white">Add Service</span>
                        <span className="text-sm text-gray-500 dark:text-dark-400">Define a new service offering</span>
                    </button>
                    <button
                        onClick={() => onQuickAction && onQuickAction('messages', {})}
                        className="p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-left shadow-sm"
                    >
                        <span className="block font-bold mb-1 text-dark-900 dark:text-white">View Messages</span>
                        <span className="text-sm text-gray-500 dark:text-dark-400">Check new contact form submissions</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
