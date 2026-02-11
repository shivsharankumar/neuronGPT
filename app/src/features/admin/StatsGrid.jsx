import React from 'react';

const StatCard = ({ icon, color, title, value, subtext, change, changeColor }) => (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center`}>
                {icon}
            </div>
            <span className={`text-xs font-medium ${changeColor} px-2 py-1 rounded`}>{change}</span>
        </div>
        <div className="text-2xl font-bold text-text-primary mb-1">{value}</div>
        <div className="text-sm text-text-tertiary">{subtext}</div>
    </div>
);

const StatsGrid = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
                icon={<i className="fa-solid fa-users text-blue-600 text-xl"></i>}
                color="bg-blue-100"
                title="Total Users"
                value="24,583"
                subtext="Total Users"
                change="+12.5%"
                changeColor="text-green-600 bg-green-50"
            />
            <StatCard
                icon={<i className="fa-solid fa-comments text-purple-600 text-xl"></i>}
                color="bg-purple-100"
                title="Conversations"
                value="1.2M"
                subtext="Conversations"
                change="+8.3%"
                changeColor="text-green-600 bg-green-50"
            />
            <StatCard
                icon={<i className="fa-solid fa-bolt text-gold-primary text-xl"></i>}
                color="bg-gold-primary/10"
                title="Credits Used"
                value="45.2M"
                subtext="Credits Used"
                change="-3.2%"
                changeColor="text-red-600 bg-red-50"
            />
            <StatCard
                icon={<i className="fa-solid fa-dollar-sign text-green-600 text-xl"></i>}
                color="bg-green-100"
                title="Msr"
                value="$128.4K"
                subtext="Monthly Revenue"
                change="+15.7%"
                changeColor="text-green-600 bg-green-50"
            />
        </div>
    );
};

export default StatsGrid;
