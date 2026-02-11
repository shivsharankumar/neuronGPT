import React from 'react';
import Button from '../components/ui/Button';
import ProviderCard from '../features/providers/ProviderCard';

const ProviderManagement = () => {
    // Mock Data
    const providers = [
        { name: 'UX Pilot AI', model: 'GPT-4, GPT-3.5', icon: 'fa-solid fa-robot', iconColor: 'bg-gradient-to-br from-green-400 to-green-600', status: 'Healthy', priority: 1, time: '2 minutes ago', responseTime: '234ms' },
        { name: 'UX Pilot AI', model: 'UX Pilot 3 Opus', icon: 'fa-solid fa-brain', iconColor: 'bg-gradient-to-br from-blue-400 to-blue-600', status: 'Healthy', priority: 2, time: '2 minutes ago', responseTime: '189ms' },
        { name: 'Google AI', model: 'Gemini Pro', icon: 'fa-solid fa-gem', iconColor: 'bg-gradient-to-br from-purple-400 to-purple-600', status: 'Degraded', priority: 3, time: '3 minutes ago', responseTime: '1,245ms' },
        { name: 'Cohere', model: 'Command R+', icon: 'fa-solid fa-fire', iconColor: 'bg-gradient-to-br from-orange-400 to-orange-600', status: 'Healthy', priority: 4, time: '2 minutes ago', responseTime: '312ms' },
        { name: 'Mistral AI', model: 'Mistral Large', icon: 'fa-solid fa-microchip', iconColor: 'bg-gradient-to-br from-red-400 to-red-600', status: 'Down', priority: 5, time: '5 minutes ago', responseTime: 'Timeout' },
        { name: 'Perplexity', model: 'Sonar Large', icon: 'fa-solid fa-wand-magic-sparkles', iconColor: 'bg-gradient-to-br from-indigo-400 to-indigo-600', status: 'Healthy', priority: 6, time: '2 minutes ago', responseTime: '278ms' },
        { name: 'Together AI', model: 'Llama 3 70B', icon: 'fa-solid fa-layer-group', iconColor: 'bg-gradient-to-br from-teal-400 to-teal-600', status: 'Degraded', priority: 7, time: '4 minutes ago', responseTime: '892ms' },
        { name: 'Stability AI', model: 'SDXL Turbo', icon: 'fa-solid fa-image', iconColor: 'bg-gradient-to-br from-pink-400 to-pink-600', status: 'Healthy', priority: 8, time: '2 minutes ago', responseTime: '456ms' },
        { name: 'Replicate', model: 'Open Source Models', icon: 'fa-solid fa-code', iconColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600', status: 'Healthy', priority: 9, time: '3 minutes ago', responseTime: '567ms' },
        { name: 'Hugging Face', model: 'Inference API', icon: 'fa-solid fa-database', iconColor: 'bg-gradient-to-br from-gray-400 to-gray-600', status: 'Healthy', priority: 10, time: '2 minutes ago', responseTime: '345ms' },
        { name: 'DALL-E', model: 'Image Generation', icon: 'fa-solid fa-palette', iconColor: 'bg-gradient-to-br from-amber-400 to-amber-600', status: 'Not Set', priority: '-', time: '—', responseTime: '—' },
    ];

    return (
        <div className="flex flex-col min-h-full">
            <header id="page-header" className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10 shrink-0">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="font-display text-2xl font-bold text-text-primary">Provider & API Key Management</h1>
                        <p className="text-sm text-text-tertiary mt-1">Configure and manage AI provider integrations</p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Button className="flex items-center space-x-2">
                            <i className="fa-solid fa-plus text-sm"></i>
                            <span>Add Provider</span>
                        </Button>
                        <Button variant="white" className="flex items-center space-x-2">
                            <i className="fa-solid fa-rotate text-sm"></i>
                            <span>Refresh All</span>
                        </Button>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto">
                <div id="stats-overview" className="px-8 py-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white rounded-xl p-5 border border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <i className="fa-solid fa-circle-check text-green-600 text-lg"></i>
                                </div>
                                <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">Active</span>
                            </div>
                            <p className="text-2xl font-bold text-text-primary">8</p>
                            <p className="text-sm text-text-tertiary mt-1">Healthy Providers</p>
                        </div>

                        <div className="bg-white rounded-xl p-5 border border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                                    <i className="fa-solid fa-triangle-exclamation text-yellow-600 text-lg"></i>
                                </div>
                                <span className="text-xs font-medium text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">Warning</span>
                            </div>
                            <p className="text-2xl font-bold text-text-primary">2</p>
                            <p className="text-sm text-text-tertiary mt-1">Degraded Providers</p>
                        </div>

                        <div className="bg-white rounded-xl p-5 border border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                    <i className="fa-solid fa-circle-xmark text-red-600 text-lg"></i>
                                </div>
                                <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full">Down</span>
                            </div>
                            <p className="text-2xl font-bold text-text-primary">1</p>
                            <p className="text-sm text-text-tertiary mt-1">Offline Providers</p>
                        </div>

                        <div className="bg-white rounded-xl p-5 border border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <i className="fa-solid fa-clock text-blue-600 text-lg"></i>
                                </div>
                                <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">Recent</span>
                            </div>
                            <p className="text-2xl font-bold text-text-primary">2m ago</p>
                            <p className="text-sm text-text-tertiary mt-1">Last Health Check</p>
                        </div>
                    </div>
                </div>

                <div id="providers-grid-section" className="px-8 pb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {providers.map((provider, index) => (
                            <ProviderCard key={index} {...provider} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProviderManagement;
