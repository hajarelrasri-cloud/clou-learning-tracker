import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Plus, Trash2, Edit2, Check, BarChart3, Database, Shield, Zap } from 'lucide-react';

const Skills = () => {
    const { skills, addSkill, updateSkill, deleteSkill } = useAppContext();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        level: 'Intermediate',
        category: 'Cloud Services'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateSkill(editingId, formData);
            setEditingId(null);
        } else {
            addSkill(formData);
            setIsAdding(false);
        }
        setFormData({ name: '', level: 'Intermediate', category: 'Cloud Services' });
    };

    const handleEdit = (skill) => {
        setFormData(skill);
        setEditingId(skill.id);
        setIsAdding(true);
    };

    const getLevelPercentage = (level) => {
        switch (level) {
            case 'Beginner': return 33;
            case 'Intermediate': return 66;
            case 'Advanced': return 100;
            default: return 0;
        }
    };

    const categories = ['Cloud Services', 'DevOps & IaC', 'Networking', 'Security', 'Programming', 'Databases'];

    return (
        <div className="space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Technical Skills</h1>
                    <p className="text-slate-400 mt-2">Manage and visualize your cloud engineering stack.</p>
                </div>
                <button
                    onClick={() => { setIsAdding(true); setEditingId(null); }}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Skill
                </button>
            </div>

            {isAdding && (
                <Card title={editingId ? "Edit Skill" : "Add Technical Skill"} icon={BarChart3}>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Skill Name</label>
                            <input
                                type="text" required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="e.g. Terraform, EC2, Kubernetes"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Proficiency Level</label>
                            <select
                                value={formData.level}
                                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>
                        <div className="md:col-span-3 flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setIsAdding(false)}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all flex items-center gap-2"
                            >
                                <Check className="w-4 h-4" /> {editingId ? "Update" : "Save"} Skill
                            </button>
                        </div>
                    </form>
                </Card>
            )}

            {skills.length === 0 && !isAdding && (
                <div className="py-20 text-center bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl">
                    <Zap className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-slate-400">No skills added yet</h3>
                    <p className="text-slate-500 mt-2">Inventory your technical abilities to visualize your expertise.</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill) => (
                    <Card key={skill.id} className="group relative transition-all duration-300">
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(skill)} className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-md transition-colors">
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteSkill(skill.id)} className="p-1.5 bg-slate-800 text-red-400 hover:text-red-300 rounded-md transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-500/10 rounded-lg">
                                    <BarChart3 className="w-5 h-5 text-indigo-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                                    <p className="text-xs text-slate-500 font-medium">{skill.category}</p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-semibold">
                                    <span className={`${skill.level === 'Advanced' ? 'text-indigo-400' :
                                            skill.level === 'Intermediate' ? 'text-blue-400' : 'text-slate-500'
                                        }`}>
                                        {skill.level}
                                    </span>
                                    <span className="text-slate-500">{getLevelPercentage(skill.level)}%</span>
                                </div>
                                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-700 ${skill.level === 'Advanced' ? 'bg-indigo-500' :
                                                skill.level === 'Intermediate' ? 'bg-blue-500' : 'bg-slate-600'
                                            }`}
                                        style={{ width: `${getLevelPercentage(skill.level)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Skills;
