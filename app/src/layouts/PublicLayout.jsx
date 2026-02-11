import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

const PublicLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Hide header on Chat Page if desired, but user wants it visible or consistent
    // Actually, ChatPage often has its own sidebar/header.
    // However, the route nesting shows ChatPage is inside PublicLayout.
    // If the user is on /chat, maybe we want a simpler header or the same one.

    // For now, let's just fix the buttons.
    const isChatPage = location.pathname.startsWith('/chat');

    return (
        <div className="min-h-screen bg-bg-light-primary font-sans">
            <nav id="header" className="fixed top-0 left-0 right-0 z-50 glass-effect-light shadow-sm">
                <div className="max-w-[1440px] mx-auto px-6 md:px-20 h-[72px] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 gradient-gold rounded-lg flex items-center justify-center shadow-md">
                            <i className="fa-solid fa-brain text-white text-lg"></i>
                        </div>
                        <span className="font-display text-2xl font-bold text-gold-primary">Neuron</span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <a href="/#features" className="text-text-light-secondary hover:text-gold-primary transition-colors text-sm font-medium">Features</a>
                        <a href="/#pricing" className="text-text-light-secondary hover:text-gold-primary transition-colors text-sm font-medium">Pricing</a>
                        {/* Direct link to Management Pages as requested */}
                        <span onClick={() => window.location.href = '/admin/models'} className="text-text-light-secondary hover:text-gold-primary transition-colors text-sm font-medium cursor-pointer">Models</span>
                        <span onClick={() => window.location.href = '/settings'} className="text-text-light-secondary hover:text-gold-primary transition-colors text-sm font-medium cursor-pointer">API</span>
                        <a href="/#blog" className="text-text-light-secondary hover:text-gold-primary transition-colors text-sm font-medium">Blog</a>
                    </div>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                <div className="hidden md:flex flex-col items-end mr-2">
                                    <span className="text-sm font-medium text-text-light-primary">{user.email}</span>
                                    <span className="text-xs text-text-light-muted capitalize">{user.role}</span>
                                </div>
                                <Button variant="ghost" size="sm" onClick={() => {
                                    logout();
                                    navigate('/');
                                }}>Logout</Button>
                                {/* Show Settings for ALL logged in users */}
                                <Button variant="ghost" size="sm" onClick={() => navigate('/settings')}>Settings</Button>
                                {!isChatPage && (
                                    <Button variant="primary" size="sm" onClick={() => navigate('/chat')}>Go to Chat</Button>
                                )}
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Sign In</Button>
                                <Button variant="primary" size="sm" onClick={() => navigate('/login')}>Get Started Free</Button>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default PublicLayout;
