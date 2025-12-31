import { Menu, Sun, Moon, Bell } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const AdminHeader = ({ toggleSidebar }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-white/10 z-50 transition-all duration-300 flex items-center justify-between px-4 md:px-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-dark-300 md:hidden focus:outline-none focus:ring-2 focus:ring-primary-500"
                    aria-label="Toggle Menu"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3">
                    <img src="/vite.svg" alt="Logo" className="w-8 h-8 object-contain" />
                    <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent hidden sm:block truncate leading-normal py-1">
                        Admin Panel
                    </h1>
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4 shrink-0">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-dark-300 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </button>

                <div className="w-px h-6 bg-gray-200 dark:bg-white/10 mx-1"></div>

                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500 font-bold border border-primary-500/20">
                        A
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
