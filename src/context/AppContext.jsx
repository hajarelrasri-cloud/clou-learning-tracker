import React, { createContext, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';

const AppContext = createContext();

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    const { user } = useAuth();
    const userPrefix = user?.id ? `${user.id}_` : '';

    const [certifications, setCertifications] = useLocalStorage(`${userPrefix}clt_certs`, []);
    const [projects, setProjects] = useLocalStorage(`${userPrefix}clt_projects`, []);
    const [skills, setSkills] = useLocalStorage(`${userPrefix}clt_skills`, []);
    const [roadmap, setRoadmap] = useLocalStorage(`${userPrefix}clt_roadmap`, []);
    const [studyHours, setStudyHours] = useLocalStorage(`${userPrefix}clt_study_hours`, [
        { day: 'Mon', hours: 2 },
        { day: 'Tue', hours: 4 },
        { day: 'Wed', hours: 3 },
        { day: 'Thu', hours: 5 },
        { day: 'Fri', hours: 2 },
        { day: 'Sat', hours: 6 },
        { day: 'Sun', hours: 4 },
    ]);

    // CRUD for Certifications
    const addCertification = (cert) => {
        setCertifications([...certifications, { ...cert, id: Date.now().toString() }]);
    };
    const updateCertification = (id, updatedCert) => {
        setCertifications(certifications.map(c => c.id === id ? { ...c, ...updatedCert } : c));
    };
    const deleteCertification = (id) => {
        setCertifications(certifications.filter(c => c.id !== id));
    };

    // CRUD for Projects
    const addProject = (project) => {
        setProjects([...projects, { ...project, id: Date.now().toString() }]);
    };
    const updateProject = (id, updatedProject) => {
        setProjects(projects.map(p => p.id === id ? { ...p, ...updatedProject } : p));
    };
    const deleteProject = (id) => {
        setProjects(projects.filter(p => p.id !== id));
    };

    // CRUD for Skills
    const addSkill = (skill) => {
        setSkills([...skills, { ...skill, id: Date.now().toString() }]);
    };
    const updateSkill = (id, updatedSkill) => {
        setSkills(skills.map(s => s.id === id ? { ...s, ...updatedSkill } : s));
    };
    const deleteSkill = (id) => {
        setSkills(skills.filter(s => s.id !== id));
    };

    // CRUD for Roadmap
    const addMilestone = (milestone) => {
        setRoadmap([...roadmap, { ...milestone, id: Date.now().toString(), order: roadmap.length }]);
    };
    const updateMilestone = (id, updatedMilestone) => {
        setRoadmap(roadmap.map(m => m.id === id ? { ...m, ...updatedMilestone } : m));
    };
    const deleteMilestone = (id) => {
        setRoadmap(roadmap.filter(m => m.id !== id));
    };
    const reorderRoadmap = (newOrder) => {
        setRoadmap(newOrder);
    };

    const value = useMemo(() => ({
        certifications, addCertification, updateCertification, deleteCertification,
        projects, addProject, updateProject, deleteProject,
        skills, addSkill, updateSkill, deleteSkill,
        roadmap, addMilestone, updateMilestone, deleteMilestone, reorderRoadmap,
        studyHours, setStudyHours
    }), [certifications, projects, skills, roadmap, studyHours]);

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
