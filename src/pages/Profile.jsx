import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import {
    User,
    Mail,
    Briefcase,
    Globe,
    Linkedin,
    Github,
    Edit3,
    Save,
    CheckCircle,
    Building2,
    Trophy
} from 'lucide-react';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        jobTitle: user?.jobTitle || '',
        company: user?.company || '',
        bio: user?.bio || '',
        linkedin: user?.linkedin || '',
        github: user?.github || ''
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(formData);
        setIsEditing(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <div className="space-y-8 pb-12 animate-in fade-in duration-1000">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="relative group">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-4xl font-black text-white shadow-2xl border-4 border-slate-900 group-hover:rotate-3 transition-transform duration-500">
                            {user?.name?.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="absolute -bottom-2 -right-2 p-2 bg-slate-900 rounded-xl border border-white/10 text-indigo-400">
                            <Trophy className="w-5 h-5" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">{user?.name}</h1>
                        <p className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] mt-1 flex items-center gap-2">
                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span> {user?.jobTitle}
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${isEditing
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20'
                        }`}
                >
                    {isEditing ? 'Cancel' : <><Edit3 className="w-4 h-4" /> Edit Profile</>}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Profile Info */}
                <div className="lg:col-span-2 space-y-8">
                    <Card title="Professional Overview" icon={User}>
                        {isEditing ? (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Job Title</label>
                                        <input
                                            type="text"
                                            value={formData.jobTitle}
                                            onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Company</label>
                                        <input
                                            type="text"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Work Email</label>
                                        <div className="w-full bg-slate-900/20 border border-white/5 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed">
                                            {user?.email}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bio / Elevator Pitch</label>
                                    <textarea
                                        rows="4"
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all resize-none"
                                        placeholder="Tell us about your cloud journey..."
                                    />
                                </div>

                                <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                                    <button
                                        type="submit"
                                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
                                    >
                                        <Save className="w-4 h-4" /> Save Changes
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex items-center gap-4 group">
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email Address</p>
                                            <p className="text-sm text-slate-200 font-medium">{user?.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 group">
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all">
                                            <Briefcase className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Job Title</p>
                                            <p className="text-sm text-slate-200 font-medium">{user?.jobTitle}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 group">
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all">
                                            <Building2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Company</p>
                                            <p className="text-sm text-slate-200 font-medium">{user?.company || 'Not specified'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 group">
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all">
                                            <Globe className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Timezone</p>
                                            <p className="text-sm text-slate-200 font-medium">Auto-detected (UTC+1)</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Bio</p>
                                    <p className="text-slate-300 leading-relaxed font-medium">
                                        {user?.bio}
                                    </p>
                                </div>
                            </div>
                        )}
                    </Card>

                    {/* Experience Stats Preview */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="premium-card p-6 rounded-3xl flex items-center justify-between group">
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Learning Streak</p>
                                <p className="text-2xl font-black text-white">12 Days</p>
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:rotate-12 transition-transform">
                                <Trophy className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="premium-card p-6 rounded-3xl flex items-center justify-between group">
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Certs Goal</p>
                                <p className="text-2xl font-black text-white">2/5 Earned</p>
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:-rotate-12 transition-transform">
                                <CheckCircle className="w-6 h-6" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                    <Card title="Online Presence" icon={Globe}>
                        <div className="space-y-4">
                            {isEditing ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">LinkedIn Profile</label>
                                        <input
                                            type="text"
                                            value={formData.linkedin}
                                            onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                                            placeholder="linkedin.com/in/..."
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:border-indigo-500/50 outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">GitHub Username</label>
                                        <input
                                            type="text"
                                            value={formData.github}
                                            onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                                            placeholder="github.com/..."
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:border-indigo-500/50 outline-none"
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <a href={`https://linkedin.com/in/${user?.linkedin}`} target="_blank" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group">
                                        <div className="flex items-center gap-3 font-bold text-sm text-slate-300">
                                            <Linkedin className="w-5 h-5 text-[#0A66C2]" /> LinkedIn
                                        </div>
                                        <Edit3 className="w-4 h-4 text-slate-700 group-hover:text-slate-400" />
                                    </a>
                                    <a href={`https://github.com/${user?.github}`} target="_blank" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group">
                                        <div className="flex items-center gap-3 font-bold text-sm text-slate-300">
                                            <Github className="w-5 h-5 text-white" /> GitHub
                                        </div>
                                        <Edit3 className="w-4 h-4 text-slate-700 group-hover:text-slate-400" />
                                    </a>
                                </>
                            )}
                        </div>
                    </Card>

                    <div className="premium-card p-4 rounded-3xl bg-indigo-600 shadow-2xl shadow-indigo-600/20">
                        <h4 className="font-black text-white mb-2">Portfolio View</h4>
                        <p className="text-xs text-indigo-100 mb-4 leading-relaxed font-medium">Enable public portfolio view to showcase your certifications and skills to recruiters.</p>
                        <button className="w-full bg-white text-indigo-600 font-bold text-xs py-2.5 rounded-xl hover:bg-slate-100 transition-colors">Generate Portfolio Link</button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-10 right-10 bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-50 font-bold"
                    >
                        <CheckCircle className="w-5 h-5" /> Profile updated successfully
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Profile;
