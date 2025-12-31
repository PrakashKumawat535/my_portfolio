import { useState } from 'react';
import { Routes, Route, Navigate, Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import DashboardHome from '../components/admin/DashboardHome';
import ProjectManager from '../components/admin/ProjectManager';
import ServiceManager from '../components/admin/ServiceManager';
import BlogManager from '../components/admin/BlogManager';
import SkillManager from '../components/admin/SkillManager';
import ContactManager from '../components/admin/ContactManager';
import ExperienceManager from '../components/admin/ExperienceManager';
import AdminHeader from '../components/admin/AdminHeader';
import { ThemeProvider } from '../context/ThemeContext';

const AdminDashboard = () => {
    const [initialAction, setInitialAction] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const handleQuickAction = (tab, action) => {
        setInitialAction(action);
        navigate(`/admin/dashboard/${tab}`);
    };

    return (
        <ThemeProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-dark-900 text-dark-900 dark:text-white transition-colors duration-300">
                <AdminHeader toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                />

                <div className="pt-16 flex flex-col transition-all duration-300 md:ml-64 min-h-screen">
                    <main className="flex-1 p-4 overflow-x-hidden w-full max-w-[100vw]">
                        <Routes>
                            <Route index element={<DashboardHome onQuickAction={handleQuickAction} />} />
                            <Route path="projects" element={<ProjectManager initialAction={initialAction} onActionHandled={() => setInitialAction(null)} />} />
                            <Route path="services" element={<ServiceManager initialAction={initialAction} onActionHandled={() => setInitialAction(null)} />} />
                            <Route path="experience" element={<ExperienceManager />} />
                            <Route path="blogs" element={<BlogManager initialAction={initialAction} onActionHandled={() => setInitialAction(null)} />} />
                            <Route path="skills" element={<SkillManager />} />
                            <Route path="messages" element={<ContactManager />} />
                            <Route path="*" element={<Navigate to="" replace />} />
                        </Routes>
                        <Outlet />
                    </main>
                </div>
            </div>
        </ThemeProvider>
    );
};

export default AdminDashboard;

