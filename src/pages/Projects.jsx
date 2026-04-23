import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Plus, Trash2, Edit2, Check, Github, Link, Terminal, Layout } from 'lucide-react';

const Projects = () => {
    const { projects, addProject, updateProject, deleteProject } = useAppContext();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        tech: '',
        status: 'In Progress',
        github: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const projectData = {
            ...formData,
            tech: formData.tech.split(',').map(t => t.trim()).filter(t => t !== '')
        };

        if (editingId) {
            updateProject(editingId, projectData);
            setEditingId(null);
        } else {
            addProject(projectData);
            setIsAdding(false);
        }
        setFormData({ title: '', description: '', tech: '', status: 'In Progress', github: '' });
    };

    const handleEdit = (project) => {
        setFormData({ ...project, tech: project.tech.join(', ') });
        setEditingId(project.id);
        setIsAdding(true);
    };

    return (
        <div className="space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Cloud Projects</h1>
                    <p className="text-slate-400 mt-2">Showcase your hands-on cloud architecture and DevOps skills.</p>
                </div>
                <button
                    onClick={() => { setIsAdding(true); setEditingId(null); }}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Project
                </button>
            </div>

            {isAdding && (
                <Card title={editingId ? "Edit Project" : "Add New Cloud Project"} icon={Layout}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Project Title</label>
                                <input
                                    type="text" required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="e.g. Serverless E-commerce API"
                                />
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
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Description</label>
                            <textarea
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none h-24 resize-none"
                                placeholder="Briefly explain what you built and the cloud architecture used..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Technologies (comma separated)</label>
                                <input
                                    type="text"
                                    value={formData.tech}
                                    onChange={(e) => setFormData({ ...formData, tech: e.target.value })}
                                    className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="Terraform, AWS Lambda, DynamoDB"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">GitHub Repository Link</label>
                                <input
                                    type="url"
                                    value={formData.github}
                                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                                    className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="https://github.com/yourusername/repo"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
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
                                <Check className="w-4 h-4" /> {editingId ? "Update" : "Save"} Project
                            </button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.length === 0 && !isAdding && (
                    <div className="col-span-full py-20 text-center bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl">
                        <Layout className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                        <h3 className="text-xl font-medium text-slate-400">No projects added yet</h3>
                        <p className="text-slate-500 mt-2">Build and showcase your cloud architecture work here.</p>
                    </div>
                )}

                {projects.map((project) => (
                    <Card key={project.id} className="group relative">
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <button onClick={() => handleEdit(project)} className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-md transition-colors">
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteProject(project.id)} className="p-1.5 bg-slate-800 text-red-400 hover:text-red-300 rounded-md transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-5">
                            <div className="flex justify-between items-start">
                                <h3 className="text-xl font-bold text-white leading-tight">{project.title}</h3>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${project.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                                    }`}>
                                    {project.status}
                                </span>
                            </div>

                            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t, idx) => (
                                    <span key={idx} className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-[10px] font-medium border border-slate-700">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                                {project.github ? (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                                    >
                                        <Github className="w-4 h-4" /> Repository
                                    </a>
                                ) : (
                                    <span className="text-slate-600 text-sm flex items-center gap-2">
                                        <Github className="w-4 h-4 opacity-50" /> No link provided
                                    </span>
                                )}

                                <button
                                    onClick={() => updateProject(project.id, { status: project.status === 'Completed' ? 'In Progress' : 'Completed' })}
                                    className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3 rounded-lg transition-all ${project.status === 'Completed' ? 'bg-slate-800 text-slate-400' : 'bg-emerald-600/10 text-emerald-400 hover:bg-emerald-600/20'
                                        }`}
                                >
                                    <Check className="w-3.5 h-3.5" />
                                    {project.status === 'Completed' ? 'Re-open' : 'Mark Complete'}
                                </button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Projects;
