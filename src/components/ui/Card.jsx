import React from 'react';

export const Card = ({ children, className = '', title, subtitle, icon: Icon }) => {
    return (
        <div className={`bg-slate-900 border border-slate-800 rounded-xl overflow-hidden card-hover ${className}`}>
            {(title || Icon) && (
                <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                    <div>
                        {title && <h3 className="text-sm font-semibold text-slate-100">{title}</h3>}
                        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
                    </div>
                    {Icon && <Icon className="w-5 h-5 text-indigo-400 opacity-80" />}
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
};

export const StatCard = ({ label, value, icon: Icon, trend, trendValue, color = 'indigo' }) => {
    const colorClasses = {
        indigo: 'text-indigo-400 bg-indigo-400/10',
        blue: 'text-blue-400 bg-blue-400/10',
        emerald: 'text-emerald-400 bg-emerald-400/10',
        amber: 'text-amber-400 bg-amber-400/10',
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
                    <Icon className="w-5 h-5" />
                </div>
                {trend && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${trend === 'up' ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-400 bg-slate-400/10'
                        }`}>
                        {trend === 'up' ? '+' : ''}{trendValue}%
                    </span>
                )}
            </div>
            <div>
                <p className="text-sm font-medium text-slate-400">{label}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
            </div>
        </div>
    );
};
