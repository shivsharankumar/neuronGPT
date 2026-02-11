import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import clsx from 'clsx';

const SidebarItem = ({ to, icon, label, badge }) => (
    <NavLink
        to={to}
        className={({ isActive }) => clsx(
            'nav-item flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
            isActive ? 'active' : 'text-text-secondary hover:bg-bg-tertiary'
        )}
    >
        <i className={clsx(icon, 'w-5 text-base')}></i>
        <span>{label}</span>
        {badge && (
            <span className="ml-auto bg-gold-primary text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                {badge}
            </span>
        )}
    </NavLink>
);

const AdminLayout = () => {
    return (
        <div id="admin-interface" className="flex h-screen w-full bg-bg-secondary overflow-hidden">
            {/* Sidebar */}
            <aside id="left-navigation" className="w-[260px] bg-white border-r border-gray-200 flex flex-col z-20">
                <div id="nav-header" className="h-16 px-6 flex items-center border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 gradient-gold rounded-lg flex items-center justify-center">
                            <i className="fa-solid fa-brain text-white text-base"></i>
                        </div>
                        <div>
                            <div className="font-display text-lg font-bold text-gold-dark">Neuron</div>
                            <div className="text-xs text-text-muted">Admin Portal</div>
                        </div>
                    </div>
                </div>

                <nav id="main-navigation" className="flex-1 overflow-y-auto py-4 custom-scrollbar">
                    <div className="px-3 mb-6">
                        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider px-3 mb-2">Overview</div>
                        <div className="space-y-1">
                            <SidebarItem to="/admin" icon="fa-solid fa-chart-line" label="Dashboard" />
                            <SidebarItem to="/admin/analytics" icon="fa-solid fa-chart-pie" label="Analytics" />
                            <SidebarItem to="/admin/notifications" icon="fa-solid fa-bell" label="Notifications" badge="12" />
                        </div>
                    </div>

                    <div className="px-3 mb-6">
                        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider px-3 mb-2">Management</div>
                        <div className="space-y-1">
                            <SidebarItem to="/admin/users" icon="fa-solid fa-users" label="Users" />
                            <SidebarItem to="/admin/conversations" icon="fa-solid fa-comments" label="Conversations" />
                            <SidebarItem to="/admin/providers" icon="fa-solid fa-plug" label="Providers" />
                            <SidebarItem to="/admin/models" icon="fa-solid fa-brain" label="AI Models" />
                            <SidebarItem to="/admin/credits" icon="fa-solid fa-bolt" label="Credits" />
                        </div>
                    </div>

                    <div className="px-3 mb-6">
                        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider px-3 mb-2">Content</div>
                        <div className="space-y-1">
                            <SidebarItem to="/admin/templates" icon="fa-solid fa-file-lines" label="Templates" />
                            <SidebarItem to="/admin/knowledge" icon="fa-solid fa-book" label="Knowledge Base" />
                            <SidebarItem to="/admin/moderation" icon="fa-solid fa-shield-halved" label="Moderation" />
                        </div>
                    </div>

                    <div className="px-3 mb-6">
                        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider px-3 mb-2">System</div>
                        <div className="space-y-1">
                            <SidebarItem to="/admin/settings" icon="fa-solid fa-sliders" label="Settings" />
                            <SidebarItem to="/admin/api-keys" icon="fa-solid fa-key" label="API Keys" />
                            <SidebarItem to="/admin/logs" icon="fa-solid fa-clock-rotate-left" label="Audit Logs" />
                            <SidebarItem to="/admin/support" icon="fa-solid fa-life-ring" label="Support" />
                        </div>
                    </div>
                </nav>

                <div id="nav-footer" className="p-4 border-t border-gray-200">
                    <div className="bg-gradient-to-br from-gold-primary/10 to-gold-light/10 rounded-lg p-3 border border-gold-primary/20">
                        <div className="flex items-center space-x-2 mb-2">
                            <i className="fa-solid fa-crown text-gold-primary text-sm"></i>
                            <span className="text-xs font-semibold text-text-primary">System Status</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-text-tertiary">All systems operational</span>
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div id="main-wrapper" className="flex-1 flex flex-col bg-bg-secondary min-w-0">
                {/* Top Header */}
                <header id="top-header" className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between shrink-0">
                    <div className="flex items-center space-x-6">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i className="fa-solid fa-search text-text-muted text-sm"></i>
                            </div>
                            <input
                                type="text"
                                placeholder="Search users, conversations, settings..."
                                className="w-80 h-10 bg-bg-tertiary border border-gray-200 rounded-lg pl-10 pr-4 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-gold-primary transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="relative w-10 h-10 flex items-center justify-center text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all">
                            <i className="fa-solid fa-bell text-lg"></i>
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-primary rounded-full"></span>
                        </button>

                        <button className="w-10 h-10 flex items-center justify-center text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all">
                            <i className="fa-solid fa-gear text-lg"></i>
                        </button>

                        <div className="w-px h-6 bg-gray-200"></div>

                        <button className="flex items-center space-x-3 hover:bg-bg-tertiary rounded-lg px-3 py-2 transition-all">
                            <div className="w-9 h-9 rounded-full border-2 border-gold-primary overflow-hidden flex items-center justify-center bg-gray-100">
                                <i className="fa-solid fa-user text-gray-400"></i>
                                {/* Placeholder for avatar */}
                            </div>
                            <div className="text-left hidden md:block">
                                <div className="text-sm font-semibold text-text-primary">Admin User</div>
                                <div className="text-xs text-text-tertiary">Super Admin</div>
                            </div>
                            <i className="fa-solid fa-chevron-down text-text-muted text-xs"></i>
                        </button>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
