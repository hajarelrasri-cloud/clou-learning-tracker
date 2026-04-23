import React from 'react';
import { Search, Bell, User, Menu, Command } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ onMenuClick, isSidebarOpen }) => {
    const { user } = useAuth();
    return (
        <header className={`fixed top-0 right-0 left-0 h-20 bg-slate-950/20 backdrop-blur-xl border-b border-white/5 z-30 px-6 md:px-10 flex items-center justify-between transition-all duration-500`}>
            <div className="flex items-center gap-6">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onMenuClick}
                    className="p-2.5 text-slate-400 hover:text-white bg-white/5 rounded-xl border border-white/5 transition-all flex items-center justify-center"
                >
                    <Menu className={`w-5 h-5 transition-transform duration-500 ${isSidebarOpen ? 'rotate-90 text-indigo-400' : ''}`} />
                </motion.button>

                <div className="relative hidden lg:block group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                        <Search className="w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className="bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl pl-12 pr-12 py-2.5 text-sm text-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/30 w-80 lg:w-96 outline-none transition-all"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-white/5">
                        <Command className="w-2.5 h-2.5 text-slate-500" />
                        <span className="text-[10px] text-slate-500 font-bold">K</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 text-slate-400 hover:text-indigo-400 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl transition-all relative"
                >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-950"></span>
                </motion.button>

                <div className="h-10 w-[1px] bg-white/5 mx-2"></div>

                <Link
                    to="/profile"
                    className="flex items-center gap-4 bg-white/5 border border-white/5 hover:border-white/10 p-1.5 pr-4 rounded-2xl transition-all group"
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-xs font-black text-white shadow-lg border border-white/10 group-hover:rotate-3 transition-transform">
                        {user?.name?.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="text-left hidden sm:block">
                        <span className="text-xs font-black text-white block">{user?.name}</span>
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Professional
                        </span>
                    </div>
                </Link>
            </div>
        </header>
    );
};

export default Navbar;
