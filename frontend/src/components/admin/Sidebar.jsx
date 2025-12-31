import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FolderKanban,
    Award,
    Mail,
    FileText,
    Briefcase,
    Layers,
    LogOut
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Sidebar = ({ isOpen, onClose }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const { theme } = useTheme();

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { id: 'projects', label: 'Projects', icon: FolderKanban, path: '/admin/dashboard/projects' },
        { id: 'services', label: 'Services', icon: Layers, path: '/admin/dashboard/services' },
        { id: 'experience', label: 'Experience', icon: Briefcase, path: '/admin/dashboard/experience' },
        { id: 'skills', label: 'Skills', icon: Award, path: '/admin/dashboard/skills' },
        { id: 'blogs', label: 'Blogs', icon: FileText, path: '/admin/dashboard/blogs' },
        { id: 'messages', label: 'Messages', icon: Mail, path: '/admin/dashboard/messages' },
    ];


    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden animate-fade-in"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
                w-64 bg-white dark:bg-dark-900 
                border-r border-gray-200 dark:border-white/10 
                flex flex-col h-[calc(100vh-4rem)] md:h-full 
                fixed left-0 top-16 md:top-0 md:pt-0 
                transition-all duration-300 z-40
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                {/* Desktop Logo Area */}
                <div className="hidden md:flex items-center gap-3 px-6 h-20 border-b border-gray-200 dark:border-white/10">
                    <img src="/vite.svg" alt="Logo" className="w-8 h-8 object-contain" />
                    <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                        Admin Tool
                    </span>
                </div>

                <div className="md:hidden p-4 border-b border-gray-200 dark:border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <img src="/vite.svg" alt="Logo" className="w-6 h-6 object-contain" />
                        <span className="font-bold text-lg dark:text-white">Admin</span>
                    </div>
                    <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-white/10">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 px-4 py-2 overflow-y-auto mt-4 md:mt-0">
                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.id}
                                    to={item.path}
                                    end={item.id === 'dashboard'}
                                    onClick={() => {
                                        if (window.innerWidth < 768) {
                                            onClose();
                                        }
                                    }}
                                    className={({ isActive }) => `
                                        w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all 
                                        ${isActive
                                            ? 'bg-primary-500 text-white shadow-glow'
                                            : 'text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-dark-900 dark:hover:text-white'
                                        }
                                    `}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="font-medium">{item.label}</span>
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>
                <div className="p-4 border-t border-gray-200 dark:border-white/10">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
