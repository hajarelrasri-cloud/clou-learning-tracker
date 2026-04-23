import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Plus, Trash2, Check, Map, GripVertical, CheckCircle2, Circle } from 'lucide-react';

const Roadmap = () => {
    const { roadmap, addMilestone, updateMilestone, deleteMilestone } = useAppContext();
    const [isAdding, setIsAdding] = useState(false);
    const [newMilestone, setNewMilestone] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newMilestone.trim()) return;
        addMilestone({ title: newMilestone, completed: false });
        setNewMilestone('');
        setIsAdding(false);
    };

    const toggleComplete = (id, currentStatus) => {
        updateMilestone(id, { completed: !currentStatus });
    };

    return (
        <div className="space-y-8 pb-10 max-w-4xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">DevOps Roadmap</h1>
                    <p className="text-slate-400 mt-2">Map out your path to becoming a Senior Cloud Engineer.</p>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Milestone
                </button>
            </div>

            <Card title="Career Milestones" icon={Map}>
                <div className="space-y-4">
                    {isAdding && (
                        <form onSubmit={handleSubmit} className="flex gap-4 mb-6 animate-in slide-in-from-top-2 duration-300">
                            <input
                                autoFocus
                                type="text"
                                value={newMilestone}
                                onChange={(e) => setNewMilestone(e.target.value)}
                                placeholder="Enter milestone title (e.g., Master Kubernetes Networking)"
                                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all">Add</button>
                            <button type="button" onClick={() => setIsAdding(false)} className="bg-slate-800 text-slate-400 px-4 py-2 rounded-lg hover:text-white transition-all">Cancel</button>
                        </form>
                    )}

                    {roadmap.length === 0 && !isAdding && (
                        <div className="py-12 text-center text-slate-500 italic">
                            No milestones added yet. Start planning your cloud career!
                        </div>
                    )}

                    <div className="space-y-3 relative">
                        {/* Visual Line */}
                        {roadmap.length > 1 && (
                            <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-slate-800 -z-0"></div>
                        )}

                        {roadmap.sort((a, b) => a.order - b.order).map((milestone, index) => (
                            <div
                                key={milestone.id}
                                className={`flex items-center gap-4 p-4 rounded-xl border border-slate-800 transition-all z-10 bg-slate-900 group ${milestone.completed ? 'opacity-60 bg-slate-900/50' : 'hover:border-indigo-500/50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="text-slate-600 hidden group-hover:block cursor-grab active:cursor-grabbing">
                                        <GripVertical className="w-4 h-4" />
                                    </div>
                                    <button
                                        onClick={() => toggleComplete(milestone.id, milestone.completed)}
                                        className={`transition-colors ${milestone.completed ? 'text-emerald-500' : 'text-slate-600 hover:text-indigo-400'}`}
                                    >
                                        {milestone.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                                    </button>
                                </div>

                                <span className={`text-base font-medium flex-1 ${milestone.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                    {milestone.title}
                                </span>

                                <button
                                    onClick={() => deleteMilestone(milestone.id)}
                                    className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Recommended Milestones Section */}
            <div className="pt-8">
                <h2 className="text-xl font-bold text-white mb-6">Suggested Learning Paths</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-indigo-500/30 transition-all cursor-pointer group">
                        <h3 className="font-bold text-indigo-400 group-hover:text-indigo-300">AWS Infrastructure Path</h3>
                        <p className="text-sm text-slate-400 mt-2">Master IAM, VPC, EC2, and CloudFormation for foundational architecture skills.</p>
                    </div>
                    <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all cursor-pointer group">
                        <h3 className="font-bold text-blue-400 group-hover:text-blue-300">Modern DevOps Path</h3>
                        <p className="text-sm text-slate-400 mt-2">Learn GitOps, CI/CD with Github Actions, and Kubernetes orchestration.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Roadmap;
