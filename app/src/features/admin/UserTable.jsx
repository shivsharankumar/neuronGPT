import React from 'react';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const UserTable = () => {
    // Mock Data
    const users = [
        { id: 'USR-1234', name: 'Sarah Johnson', email: 'sarah.j@example.com', plan: 'Pro', credits: '12,450', status: 'Active', joined: 'Jan 15, 2024', avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=random' },
        { id: 'USR-1235', name: 'Michael Chen', email: 'm.chen@example.com', plan: 'Enterprise', credits: '48,920', status: 'Active', joined: 'Jan 12, 2024', avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=random' },
        { id: 'USR-1236', name: 'Emma Davis', email: 'emma.d@example.com', plan: 'Free', credits: '2,340', status: 'Active', joined: 'Jan 10, 2024', avatar: 'https://ui-avatars.com/api/?name=Emma+Davis&background=random' },
        { id: 'USR-1237', name: 'James Wilson', email: 'j.wilson@example.com', plan: 'Pro', credits: '8,750', status: 'Suspended', joined: 'Jan 08, 2024', avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=random' },
        { id: 'USR-1238', name: 'Olivia Martinez', email: 'olivia.m@example.com', plan: 'Enterprise', credits: '35,680', status: 'Active', joined: 'Jan 05, 2024', avatar: 'https://ui-avatars.com/api/?name=Olivia+Martinez&background=random' },
    ];

    const getPlanBadge = (plan) => {
        switch (plan) {
            case 'Pro': return <Badge variant="gold">Pro</Badge>;
            case 'Enterprise': return <span className="px-2.5 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">Enterprise</span>;
            case 'Free': return <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">Free</span>;
            default: return <Badge>{plan}</Badge>;
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active': return <Badge variant="success">Active</Badge>;
            case 'Suspended': return <Badge variant="warning">Suspended</Badge>;
            default: return <Badge>{status}</Badge>;
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-text-primary">Recent Users</h3>
                    <div className="flex items-center space-x-3 w-full md:w-auto">
                        <div className="relative flex-1 md:flex-none">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i className="fa-solid fa-search text-text-muted text-xs"></i>
                            </div>
                            <input
                                type="text"
                                placeholder="Search users..."
                                className="w-full md:w-64 h-9 bg-bg-tertiary border border-gray-200 rounded-lg pl-9 pr-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-gold-primary transition-all"
                            />
                        </div>
                        <button className="h-9 px-3 bg-bg-tertiary border border-gray-200 text-text-secondary hover:bg-bg-elevated rounded-lg text-sm font-medium transition-all flex items-center">
                            <i className="fa-solid fa-filter text-xs mr-1.5"></i>Filter
                        </button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-bg-secondary border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Plan</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Credits</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Joined</th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-text-tertiary uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-bg-secondary transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-3">
                                        <img src={user.avatar} alt="User" className="w-9 h-9 rounded-full" />
                                        <div>
                                            <div className="text-sm font-medium text-text-primary">{user.name}</div>
                                            <div className="text-xs text-text-tertiary">ID: {user.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-text-secondary">{user.email}</td>
                                <td className="px-6 py-4">
                                    {getPlanBadge(user.plan)}
                                </td>
                                <td className="px-6 py-4 text-sm font-medium text-text-primary">{user.credits}</td>
                                <td className="px-6 py-4">
                                    {getStatusBadge(user.status)}
                                </td>
                                <td className="px-6 py-4 text-sm text-text-tertiary">{user.joined}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-text-tertiary hover:text-text-primary transition-colors">
                                        <i className="fa-solid fa-ellipsis-vertical"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-text-tertiary">Showing 1 to 5 of 24,583 users</div>
                <div className="flex items-center space-x-2">
                    <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-text-tertiary hover:bg-bg-tertiary transition-all disabled:opacity-50" disabled>
                        <i className="fa-solid fa-chevron-left text-xs"></i>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center bg-gold-primary text-white rounded-lg font-medium text-sm">1</button>
                    <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-text-secondary hover:bg-bg-tertiary transition-all">2</button>
                    <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-text-secondary hover:bg-bg-tertiary transition-all">3</button>
                    <span className="text-text-muted">...</span>
                    <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-text-tertiary hover:bg-bg-tertiary transition-all">
                        <i className="fa-solid fa-chevron-right text-xs"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserTable;
