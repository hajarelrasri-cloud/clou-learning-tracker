import React from 'react';
import { useAppContext } from '../context/AppContext';
import { StatCard, Card } from '../components/ui/Card';
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip
} from 'recharts';
import {
    Award,
    Hourglass,
    CheckCircle2,
    Zap,
    TrendingUp,
    ArrowUpRight,
    ChevronRight,
    Terminal,
    Server
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { certifications, projects, roadmap, skills, studyHours } = useAppContext();

    // Calculate stats
    const inProgressCerts = certifications.filter(c => c.status === 'In Progress').length;
    const completedCerts = certifications.filter(c => c.status === 'Completed').length;
    const completedProjects = projects.filter(p => p.status === 'Completed').length;
    const completedRoadmap = roadmap.filter(r => r.completed).length;

    // Get current focus (most recently active or first in progress cert)
    const currentFocus = certifications.find(c => c.status === 'In Progress') || certifications[0] || null;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Cloud Dashboard</h1>
                    <p className="text-slate-400 mt-2">Welcome back. You have {inProgressCerts} certifications in progress.</p>
                </div>
                <div className="flex gap-2">
                    <Link to="/certifications" className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-all">View All Certs</Link>
                    <Link to="/projects" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-all">Add Project</Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    label="In Progress Certs"
                    value={inProgressCerts}
                    icon={Hourglass}
                    color="amber"
                />
                <StatCard
                    label="Completed Certs"
                    value={completedCerts}
                    icon={CheckCircle2}
                    color="emerald"
                />
                <StatCard
                    label="Completed Projects"
                    value={completedProjects}
                    icon={Terminal}
                    color="blue"
                />
                <StatCard
                    label="Roadmap Progress"
                    value={`${completedRoadmap}/${roadmap.length}`}
                    icon={Zap}
                    color="indigo"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart/Progress Area */}
                <Card title="Current Certification Focus" className="lg:col-span-2" icon={Award}>
                    {currentFocus ? (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                                        <Server className="w-6 h-6 text-indigo-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-100">{currentFocus.name}</h4>
                                        <p className="text-xs text-slate-400">{currentFocus.provider} • {currentFocus.progress}% Complete</p>
                                    </div>
                                </div>
                                <Link to="/certifications" className="text-indigo-400 hover:text-indigo-300 transform transition-transform hover:translate-x-1">
                                    <ArrowUpRight className="w-5 h-5" />
                                </Link>
                            </div>

                            <div className="w-full bg-slate-800 rounded-full h-2.5">
                                <div className="bg-indigo-500 h-2.5 rounded-full transition-all duration-1000" style={{ width: `${currentFocus.progress}%` }}></div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Exam Date</p>
                                    <p className="text-sm font-medium text-slate-200 mt-1">{currentFocus.targetDate || 'Not set'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Status</p>
                                    <p className="text-sm font-medium text-amber-400 mt-1">{currentFocus.status}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Skills</p>
                                    <p className="text-sm font-medium text-slate-200 mt-1">{skills.length}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Projects</p>
                                    <p className="text-sm font-medium text-blue-400 mt-1">{projects.length}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="py-10 text-center">
                            <p className="text-slate-500 italic">No certifications tracked yet. Add one to see your focus here!</p>
                            <Link to="/certifications" className="text-indigo-400 text-sm mt-4 inline-block hover:underline">Go to Certifications</Link>
                        </div>
                    )}
                </Card>

                {/* Weekly Progress Chart */}
                <Card title="Weekly Learning Hours" icon={TrendingUp}>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={studyHours}>
                                <defs>
                                    <linearGradient id="colorHoursDash" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="day"
                                    stroke="#64748b"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="hours"
                                    stroke="#6366f1"
                                    fillOpacity={1}
                                    fill="url(#colorHoursDash)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <Link to="/analytics" className="w-full mt-4 flex items-center justify-center gap-1 text-xs text-slate-500 hover:text-white transition-colors">
                        View Full Analytics <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                </Card>
            </div>

            {/* Projects Preview */}
            <h2 className="text-xl font-bold text-white pt-4">Recent Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.slice(0, 3).map((project) => (
                    <Card key={project.id} className="p-0">
                        <div className="p-5 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-3">
                                <h3 className="text-sm font-bold text-white">{project.title}</h3>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${project.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                                    }`}>
                                    {project.status}
                                </span>
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-2 mb-4 flex-1">{project.description}</p>
                            <div className="flex flex-wrap gap-1 mt-auto">
                                {project.tech.slice(0, 3).map((t, idx) => (
                                    <span key={idx} className="text-[9px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">{t}</span>
                                ))}
                            </div>
                        </div>
                    </Card>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-8 text-center bg-slate-900/30 border border-dashed border-slate-800 rounded-xl">
                        <p className="text-sm text-slate-500">No projects to show. Start building!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
