import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('clt_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Basic local auth simulation
        if (email && password) {
            const storedProfiles = JSON.parse(localStorage.getItem('clt_profiles') || '{}');
            const existingProfile = storedProfiles[email];

            const userData = existingProfile || {
                email,
                name: email.split('@')[0],
                id: email,
                jobTitle: 'Cloud Engineer',
                company: '',
                bio: 'Cloud Engineering Professional building scalable architectures.',
                linkedin: '',
                github: '',
                avatarColor: '#6366f1'
            };

            setUser(userData);
            localStorage.setItem('clt_user', JSON.stringify(userData));

            // Save to profiles bank
            if (!existingProfile) {
                storedProfiles[email] = userData;
                localStorage.setItem('clt_profiles', JSON.stringify(storedProfiles));
            }
            return true;
        }
        return false;
    };

    const updateProfile = (profileData) => {
        const updatedUser = { ...user, ...profileData };
        setUser(updatedUser);
        localStorage.setItem('clt_user', JSON.stringify(updatedUser));

        // Update in profiles bank
        const storedProfiles = JSON.parse(localStorage.getItem('clt_profiles') || '{}');
        storedProfiles[user.email] = updatedUser;
        localStorage.setItem('clt_profiles', JSON.stringify(storedProfiles));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('clt_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, updateProfile, isAuthenticated: !!user, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
