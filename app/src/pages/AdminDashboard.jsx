import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, token } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({ total_users: 0, total_conversations: 0, total_messages: 0 });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        const API_URL = 'http://localhost:8000';
        const headers = { 'Authorization': `Bearer ${token}` };

        // Fetch Users
        fetch(`${API_URL}/admin/users`, { headers })
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error(err));

        // Fetch Stats
        fetch(`${API_URL}/admin/stats`, { headers })
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error(err));

    }, [user, navigate, token]);

    return (
        <div className="min-h-screen bg-bg-light-primary p-8">
            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-text-light-primary">Admin Dashboard</h1>
                        <p className="text-text-light-tertiary">Overview of system activity and users</p>
                    </div>
                    <button
                        onClick={() => navigate('/chat')}
                        className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-text-light-secondary hover:bg-gray-50 font-medium"
                    >
                        Back to Chat
                    </button>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <span className="text-sm font-medium text-text-light-muted uppercase tracking-wider">Total Users</span>
                        <div className="mt-2 flex items-baseline">
                            <span className="text-4xl font-bold text-text-light-primary">{stats.total_users}</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <span className="text-sm font-medium text-text-light-muted uppercase tracking-wider">Total Conversations</span>
                        <div className="mt-2 flex items-baseline">
                            <span className="text-4xl font-bold text-gold-primary">{stats.total_conversations}</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <span className="text-sm font-medium text-text-light-muted uppercase tracking-wider">Total Messages</span>
                        <div className="mt-2 flex items-baseline">
                            <span className="text-4xl font-bold text-blue-500">{stats.total_messages}</span>
                        </div>
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                        <h2 className="text-lg font-bold text-text-light-primary">Registered Users</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-text-light-secondary">
                            <thead className="bg-gray-50 text-xs uppercase font-medium text-text-light-muted">
                                <tr>
                                    <th className="px-6 py-3">ID</th>
                                    <th className="px-6 py-3">Email</th>
                                    <th className="px-6 py-3">Role</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium">{user.id}</td>
                                        <td className="px-6 py-4">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="flex items-center text-green-600">
                                                <span className="h-1.5 w-1.5 rounded-full bg-green-600 mr-2"></span>
                                                Active
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
