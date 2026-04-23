import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DashboardLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    return (
        <div className="min-h-screen mesh-gradient grid-bg font-sans text-slate-200 flex overflow-hidden">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

            {/* Mobile Backdrop */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            <div className={`flex-1 flex flex-col min-h-screen relative z-10 overflow-y-auto transition-all duration-500`}>
                <Navbar
                    onMenuClick={() => setSidebarOpen(!sidebarOpen)}
                    isSidebarOpen={sidebarOpen}
                />

                <AnimatePresence mode="wait">
                    <motion.main
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className={`flex-1 pt-24 px-4 md:px-10 pb-16 w-full max-w-7xl mx-auto`}
                    >
                        {children}
                    </motion.main>
                </AnimatePresence>

                <footer className="px-8 py-6 border-t border-white/5 text-center text-sm text-slate-500 glass-morphism mt-auto">
                    &copy; {new Date().getFullYear()} Cloud Learning Tracker. Designed for Senior Engineers.
                </footer>
            </div>
        </div>
    );
};

export default DashboardLayout;
