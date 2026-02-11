import React, { useState } from 'react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const ModelManagement = () => {
    // Mock Data based on PRD 11.1
    const [models] = useState([
        { id: 1, name: 'GPT-4o', provider: 'OpenAI', category: 'Chat', inputCost: '0.03', outputCost: '0.06', minTier: 'Pro', status: true, icon: 'fa-solid fa-bolt' },
        { id: 2, name: 'Claude 3.5 Sonnet', provider: 'Anthropic', category: 'Code', inputCost: '0.015', outputCost: '0.075', minTier: 'Pro', status: true, icon: 'fa-solid fa-robot' },
        { id: 3, name: 'Gemini 1.5 Pro', provider: 'Google', category: 'Chat', inputCost: '0.007', outputCost: '0.021', minTier: 'Starter', status: true, icon: 'fa-solid fa-gem' },
        { id: 4, name: 'Llama 3.1 70B', provider: 'Meta', category: 'Chat', inputCost: '0.001', outputCost: '0.002', minTier: 'Free', status: true, icon: 'fa-solid fa-layer-group' },
        { id: 5, name: 'DALL-E 3', provider: 'OpenAI', category: 'Image', inputCost: '0.040', outputCost: '—', minTier: 'Pro', status: false, icon: 'fa-solid fa-image' },
    ]);

    const getCategoryBadge = (cat) => {
        switch (cat) {
            case 'Chat': return <Badge variant="info">Chat</Badge>;
            case 'Code': return <Badge variant="gold">Code</Badge>;
            case 'Image': return <Badge variant="warning">Image</Badge>;
            default: return <Badge>{cat}</Badge>;
        }
    };

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display text-3xl font-bold text-text-primary">Model Configuration</h1>
                    <p className="text-text-secondary mt-1">Manage AI models, pricing, and access tiers</p>
                </div>
                <Button className="flex items-center space-x-2">
                    <i className="fa-solid fa-plus text-sm"></i>
                    <span>Add Model</span>
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead className="bg-bg-secondary border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Model</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Category</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Input Cost <span className="text-text-muted normal-case font-normal">(per 1K)</span></th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Output Cost <span className="text-text-muted normal-case font-normal">(per 1K)</span></th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Min Tier</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-text-tertiary uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {models.map(model => (
                            <tr key={model.id} className="hover:bg-bg-secondary transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center text-text-secondary">
                                            <i className={model.icon}></i>
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-text-primary">{model.name}</div>
                                            <div className="text-xs text-text-tertiary">{model.provider}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {getCategoryBadge(model.category)}
                                </td>
                                <td className="px-6 py-4 text-sm font-mono text-text-primary">
                                    ${model.inputCost}
                                </td>
                                <td className="px-6 py-4 text-sm font-mono text-text-primary">
                                    ${model.outputCost}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 bg-bg-elevated text-text-secondary text-xs font-medium rounded-full border border-gray-200">
                                        {model.minTier}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer bg-green-500">
                                        <span className="inline-block h-3.5 w-3.5 transform rounded-full bg-white transition translate-x-5" />
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button className="text-text-tertiary hover:text-gold-primary transition-colors">
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </button>
                                    <button className="text-text-tertiary hover:text-red-600 transition-colors">
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ModelManagement;
