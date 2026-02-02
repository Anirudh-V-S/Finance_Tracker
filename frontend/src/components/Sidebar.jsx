import React from 'react';
import { Home, PieChart, Users, Settings, LogOut, TrendingUp, ShieldCheck } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', icon: Home, label: 'Dashboard' },
        { id: 'history', icon: PieChart, label: 'Spending History' },
        { id: 'social', icon: Users, label: 'Community' },
        { id: 'prediction', icon: TrendingUp, label: 'AI Predictor' },
        { id: 'admin', icon: ShieldCheck, label: 'Admin Panel' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="w-64 h-screen glass-panel rounded-none border-y-0 border-l-0 flex flex-col p-6 sticky top-0">
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <TrendingUp className="text-white" size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight">FinTrace <span className="text-indigo-500">AI</span></span>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === item.id
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="mt-auto border-t border-white/10 pt-6">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
