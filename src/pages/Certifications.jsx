import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Plus, Trash2, Edit2, X, Check, Calendar, Award } from 'lucide-react';

const Certifications = () => {
    const { certifications, addCertification, updateCertification, deleteCertification } = useAppContext();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        provider: 'AWS',
        status: 'In Progress',
        targetDate: '',
        progress: 0
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateCertification(editingId, formData);
            setEditingId(null);
        } else {
            addCertification(formData);
            setIsAdding(false);
        }
        setFormData({ name: '', provider: 'AWS', status: 'In Progress', targetDate: '', progress: 0 });
    };

    const handleEdit = (cert) => {
        setFormData(cert);
        setEditingId(cert.id);
        setIsAdding(true);
    };

    const statusColors = {
        'Planned': 'text-slate-400 bg-slate-400/10',
        'In Progress': 'text-amber-400 bg-amber-400/10',
        'Completed': 'text-emerald-400 bg-emerald-400/10'
    };

    return (
        <div className="space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Certifications</h1>
                    <p className="text-slate-400 mt-2">Track your journey to cloud expertise.</p>
                </div>
                <button
                    onClick={() => { setIsAdding(true); setEditingId(null); }}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Certification
                </button>
            </div>

            {isAdding && (
                <Card title={editingId ? "Edit Certification" : "Add New Certification"} icon={Award}>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Certification Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="e.g. AWS Solutions Architect Associate"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Provider</label>
                            <select
                                value={formData.provider}
                                onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="AWS">AWS</option>
                                <option value="Azure">Azure</option>
                                <option value="GCP">GCP</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Status</label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="Planned">Planned</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Target Exam Date</label>
                            <input
                                type="date"
                                value={formData.targetDate}
                                onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-400 flex justify-between">
                                <span>Progress</span>
                                <span>{formData.progress}%</span>
                            </label>
                            <input
                                type="range"
                                min="0" max="100"
                                value={formData.progress}
                                onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) })}
                                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                        </div>
                        <div className="md:col-span-2 flex justify-end gap-3 mt-4">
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
                                <Check className="w-4 h-4" /> {editingId ? "Update" : "Save"} Certification
                            </button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.length === 0 && !isAdding && (
                    <div className="col-span-full py-20 text-center bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl">
                        <Award className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                        <h3 className="text-xl font-medium text-slate-400">No certifications tracked yet</h3>
                        <p className="text-slate-500 mt-2">Add your first AWS, Azure, or GCP certification to begin.</p>
                    </div>
                )}

                {certifications.map((cert) => (
                    <Card key={cert.id} className="group relative">
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(cert)} className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-md transition-colors">
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteCertification(cert.id)} className="p-1.5 bg-slate-800 text-red-400 hover:text-red-300 rounded-md transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="inline-block px-2 py-1 rounded text-[10px] font-bold uppercase bg-indigo-600/10 text-indigo-400">
                                {cert.provider}
                            </div>

                            <h3 className="text-lg font-bold text-white leading-tight pr-10">{cert.name}</h3>

                            <div className="flex items-center justify-between text-sm">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[cert.status]}`}>
                                    {cert.status}
                                </span>
                                {cert.targetDate && (
                                    <div className="flex items-center gap-1.5 text-slate-500">
                                        <Calendar className="w-3.5 h-3.5" />
                                        <span>{new Date(cert.targetDate).toLocaleDateString()}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>Progress</span>
                                    <span>{cert.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-500 ${cert.status === 'Completed' ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                                        style={{ width: `${cert.progress}%` }}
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

export default Certifications;
