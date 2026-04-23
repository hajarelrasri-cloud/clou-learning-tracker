import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar
} from 'recharts';
import { BarChart3, TrendingUp, Award, Zap, PieChart as PieIcon } from 'lucide-react';

const Analytics = () => {
    const { certifications, projects, skills, roadmap, studyHours } = useAppContext();

    // Data for Certifications Pie Chart
    const certData = useMemo(() => {
        const counts = {
            Completed: certifications.filter(c => c.status === 'Completed').length,
            InProgress: certifications.filter(c => c.status === 'In Progress').length,
            Planned: certifications.filter(c => c.status === 'Planned').length,
        };
        return [
            { name: 'Completed', value: counts.Completed, color: '#10b981' }, // Emerald 500
            { name: 'In Progress', value: counts.InProgress, color: '#f59e0b' }, // Amber 500
            { name: 'Planned', value: counts.Planned, color: '#64748b' }, // Slate 500
        ].filter(item => item.value > 0);
    }, [certifications]);

    // Data for Skills Radar Chart
    const skillCategoryData = useMemo(() => {
        const categories = ['Cloud Services', 'DevOps & IaC', 'Networking', 'Security', 'Programming', 'Databases'];
        return categories.map(cat => {
            const catSkills = skills.filter(s => s.category === cat);
            const avgLevel = catSkills.length > 0
                ? catSkills.reduce((acc, s) => acc + (s.level === 'Advanced' ? 100 : s.level === 'Intermediate' ? 66 : 33), 0) / catSkills.length
                : 0;
            return { subject: cat, value: avgLevel, fullMark: 100 };
        });
    }, [skills]);

    // Aggregate completion summary
    const summary = useMemo(() => {
        const totalItems = certifications.length + projects.length + roadmap.length;
        const completedItems =
            certifications.filter(c => c.status === 'Completed').length +
            projects.filter(p => p.status === 'Completed').length +
            roadmap.filter(r => r.completed).length;

        return {
            total: totalItems,
            completed: completedItems,
            percentage: totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0
        };
    }, [certifications, projects, roadmap]);

    if (certifications.length === 0 && skills.length === 0 && projects.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-6 animate-in fade-in duration-700">
                <div className="bg-slate-900 p-8 rounded-full border border-slate-800">
                    <BarChart3 className="w-16 h-16 text-slate-700" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white">No Analytics Data Yet</h1>
                    <p className="text-slate-400 max-w-md mt-4">Start adding certifications, skills, and projects to see your career progress visualized here.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-10 animate-in fade-in duration-1000">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Career Analytics</h1>
                    <p className="text-slate-400 mt-2">Data-driven insights into your cloud engineering growth.</p>
                </div>
            </div>

            {/* Summary Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
                    <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-500">
                        <TrendingUp className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Completion</p>
                        <h3 className="text-3xl font-bold text-white leading-tight">{summary.percentage}%</h3>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
                    <div className="p-4 bg-indigo-500/10 rounded-xl text-indigo-500">
                        <Award className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Certs Earned</p>
                        <h3 className="text-3xl font-bold text-white leading-tight">{certifications.filter(c => c.status === 'Completed').length}</h3>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
                    <div className="p-4 bg-blue-500/10 rounded-xl text-blue-500">
                        <Zap className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Skills</p>
                        <h3 className="text-3xl font-bold text-white leading-tight">{skills.length}</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Weekly Study Hours */}
                <Card title="Weekly Study Hours" icon={TrendingUp}>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={studyHours}>
                                <defs>
                                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis
                                    dataKey="day"
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(val) => `${val}h`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="hours"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorHours)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Certifications Distribution */}
                <Card title="Certification Roadmap Status" icon={PieIcon}>
                    <div className="h-80 w-full flex items-center justify-center">
                        {certData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={certData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {certData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <p className="text-slate-500 italic">No certifications added yet.</p>
                        )}
                    </div>
                    <div className="flex justify-center gap-6 mt-4">
                        {certData.map((item) => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                <span className="text-xs text-slate-400">{item.name} ({item.value})</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Skills Radar */}
                <Card title="Knowledge Distribution" icon={BarChart3}>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={skillCategoryData}>
                                <PolarGrid stroke="#334155" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                <Radar
                                    name="Proficiency"
                                    dataKey="value"
                                    stroke="#6366f1"
                                    fill="#6366f1"
                                    fillOpacity={0.6}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Skills Breakdown Bar Chart */}
                <Card title="Top Category Skills" icon={BarChart3}>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={skillCategoryData.filter(d => d.value > 0)}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis
                                    dataKey="subject"
                                    stroke="#94a3b8"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    hide
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                                />
                                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Analytics;
