import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Redirect to where they were trying to go, or default to chat
    const from = location.state?.from?.pathname || '/chat';

    const handleSubmit = async (e) => {
        e.preventDefault();
        let success;

        if (isLogin) {
            success = await login(email, password);
        } else {
            success = await register(email, password);
        }

        if (success) {
            navigate(from, { replace: true });
        } else {
            alert("Authentication failed. Please check credentials.");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-bg-light-secondary px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                    <div className="mx-auto w-12 h-12 bg-gold-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-brain text-gold-primary text-xl"></i>
                    </div>
                    <h2 className="text-2xl font-bold text-text-light-primary">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p className="text-text-light-tertiary mt-2">Sign in to continue to Neuron Chat</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-text-light-secondary mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-primary focus:ring-1 focus:ring-gold-primary outline-none transition-all text-text-light-primary"
                            placeholder="name@company.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light-secondary mb-2">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold-primary focus:ring-1 focus:ring-gold-primary outline-none transition-all text-text-light-primary"
                            placeholder="••••••••"
                        />
                    </div>

                    <Button className="w-full py-3" size="lg">
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm text-gold-primary hover:text-gold-dark font-medium transition-colors"
                    >
                        {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                    </button>
                    <div className="mt-4 text-xs text-center text-gray-400">
                        <p>Admin Login: admin@neuron.com / admin@shiv</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
