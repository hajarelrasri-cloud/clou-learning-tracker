import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Award,
    Briefcase,
    Map,
    BarChart3,
    LineChart,
    LogOut,
    Cloud,
    ChevronRight
} from 'lucide-react';

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Certifications', icon: Award, path: '/certifications' },
    { name: 'Projects', icon: Briefcase, path: '/projects' },
    { name: 'Roadmap', icon: Map, path: '/roadmap' },
    { name: 'Skills', icon: BarChart3, path: '/skills' },
    { name: 'Analytics', icon: LineChart, path: '/analytics' },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navClass = ({ isActive }) =>
        `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
            ? 'bg-indigo-600/10 text-indigo-400 font-semibold shadow-lg shadow-indigo-500/5 border border-indigo-500/20'
            : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
        }`;

    return (
        <>
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 glass-morphism border-r border-white/5 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0 shadow-2xl shadow-indigo-500/10' : '-translate-x-full'
                } flex flex-col`}>
                <div className="p-8 flex items-center gap-4">
                    <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-2.5 rounded-2xl shadow-xl shadow-indigo-500/20">
                        <Cloud className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xl font-black tracking-tight text-white block">CloudTracker</span>
                        <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">Pro Edition</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={navClass}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110`} />
                                <span>{item.name}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0`} />
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <NavLink
                        to="/profile"
                        onClick={() => setIsOpen(false)}
                        className="bg-white/5 rounded-2xl p-4 mb-4 flex items-center gap-3 border border-white/5 hover:border-indigo-500/30 transition-all group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-sm font-bold text-white shadow-lg group-hover:rotate-3 transition-transform">
                            {user?.name?.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-white truncate group-hover:text-indigo-400 transition-colors">{user?.name}</p>
                            <p className="text-[10px] text-slate-500 font-medium truncate">{user?.jobTitle || user?.email}</p>
                        </div>
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all duration-300 font-medium"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
