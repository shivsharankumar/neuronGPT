import React, { useState, useEffect } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';

const API_URL = 'http://localhost:8000';

const SettingsSection = ({ title, description, children }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
            <p className="text-sm text-text-tertiary">{description}</p>
        </div>
        <div className="space-y-6">
            {children}
        </div>
    </div>
);

const Toggle = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between">
        <div>
            <div className="text-sm font-medium text-text-primary">{label}</div>
            <div className="text-xs text-text-tertiary">{description}</div>
        </div>
        <button
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-gold-primary' : 'bg-gray-200'}`}
        >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    </div>
);

const SettingsPage = ({ initialTab = 'general', simpleMode = false }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [allowRegistration, setAllowRegistration] = useState(true);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [mfaEnabled, setMfaEnabled] = useState(false);

    // API Keys State
    const [apiKeys, setApiKeys] = useState({
        database_url: '',
        openai_api_key: '',
        google_api_key: '',
        perplexity_api_key: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Fetch Settings on Load
    useEffect(() => {
        fetch(`${API_URL}/settings/`)
            .then(res => res.json())
            .then(data => {
                const loadedSettings = {};
                data.forEach(item => {
                    loadedSettings[item.key] = item.value;
                });
                setApiKeys(prev => ({ ...prev, ...loadedSettings }));
            })
            .catch(err => console.error("Failed to fetch settings", err));
    }, []);

    const handleApiKeyChange = (key, value) => {
        setApiKeys(prev => ({ ...prev, [key]: value }));
    };

    const saveSettings = async () => {
        setLoading(true);
        setMessage('');
        setError('');

        const dbUrl = apiKeys.database_url;
        if (dbUrl && dbUrl.trim() !== '') {
            // Strict NeonDB validation
            const isValidNeon = (dbUrl.startsWith('postgresql://') || dbUrl.startsWith('postgres://')) && dbUrl.includes('.neon.tech');

            if (!isValidNeon) {
                setError('Invalid Database URL. Please provide a valid NeonDB connection string (must be postgresql://... and contain .neon.tech)');
                setLoading(false);
                return;
            }
        }

        const settingsToSave = Object.entries(apiKeys).map(([key, value]) => ({ key, value }));

        try {
            const res = await fetch(`${API_URL}/settings/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings: settingsToSave })
            });

            if (res.ok) {
                setMessage('Settings saved successfully!');
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to save settings.');
            }
        } catch (err) {
            console.error("Error saving settings:", err);
            setMessage('Error connecting to server.');
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'general', label: 'General', icon: 'fa-solid fa-sliders' },
        { id: 'security', label: 'Security', icon: 'fa-solid fa-shield-halved' },
        { id: 'notifications', label: 'Notifications', icon: 'fa-solid fa-bell' },
        { id: 'api-keys', label: 'API Keys', icon: 'fa-solid fa-key' },
        { id: 'billing', label: 'Billing', icon: 'fa-solid fa-credit-card' },
    ];

    return (
        <div className="p-8 max-w-5xl mx-auto">
            {!simpleMode && (
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-display text-3xl font-bold text-text-primary">System Settings</h1>
                        <p className="text-text-secondary mt-1">Manage global configuration and preferences</p>
                    </div>
                </div>
            )}

            {simpleMode && (
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-display text-2xl font-bold text-text-primary">Configuration</h1>
                        <p className="text-text-secondary mt-1">Manage your API keys and connections</p>
                    </div>
                    <div className="flex items-center gap-4">
                        {message && <span className="text-green-600 font-medium text-sm">{message}</span>}
                        {error && <span className="text-red-500 font-medium text-sm">{error}</span>}
                        <Button onClick={saveSettings} disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </div>
            )}

            {!simpleMode && (
                <div className="flex justify-end mb-4">
                    <div className="flex items-center gap-4">
                        {message && <span className="text-green-600 font-medium text-sm">{message}</span>}
                        {error && <span className="text-red-500 font-medium text-sm">{error}</span>}
                        <Button onClick={saveSettings} disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </div>
            )}


            <div className={`flex flex-col md:flex-row gap-8 ${simpleMode ? '' : ''}`}>
                {/* Sidebar Tabs - Hide in simpleMode */}
                {!simpleMode && (
                    <div className="w-full md:w-64 shrink-0">
                        <nav className="flex flex-col space-y-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                        ? 'bg-gold-primary/10 text-gold-dark border-r-2 border-gold-primary'
                                        : 'text-text-secondary hover:bg-bg-tertiary'
                                        }`}
                                >
                                    <i className={`${tab.icon} w-5`}></i>
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                )}

                {/* Content */}
                <div className="flex-1">
                    {activeTab === 'general' && (
                        <>
                            <SettingsSection title="Platform Identity" description="Configure basic platform details">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="Application Name" defaultValue="Neuron Chat" />
                                    <Input label="Support Email" defaultValue="support@neuron.ai" type="email" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="Primary Language" defaultValue="English (US)" />
                                    <Input label="Timezone" defaultValue="UTC" />
                                </div>
                            </SettingsSection>

                            <SettingsSection title="Registration & Access" description="Control who can join the platform">
                                <Toggle
                                    label="Allow Public Registration"
                                    description="Users can sign up without an invitation"
                                    checked={allowRegistration}
                                    onChange={setAllowRegistration}
                                />
                                <div className="pt-4 border-t border-gray-100">
                                    <Toggle
                                        label="Require Email Verification"
                                        description="Users must verify email before accessing"
                                        checked={true}
                                        onChange={() => { }}
                                    />
                                </div>
                            </SettingsSection>
                        </>
                    )}

                    {activeTab === 'security' && (
                        <>
                            <SettingsSection title="Authentication" description="Configure login security policies">
                                <Toggle
                                    label="Two-Factor Authentication (MFA)"
                                    description="Enforce MFA for all admin accounts"
                                    checked={mfaEnabled}
                                    onChange={setMfaEnabled}
                                />
                                <div className="mt-4">
                                    <label className="block text-sm font-medium text-text-secondary mb-2">Session Timeout</label>
                                    <select className="w-full bg-bg-tertiary border border-gray-200 rounded-lg px-4 py-2 text-sm focus:border-gold-primary focus:outline-none">
                                        <option>15 minutes</option>
                                        <option>30 minutes</option>
                                        <option>1 hour</option>
                                        <option>4 hours</option>
                                    </select>
                                </div>
                            </SettingsSection>

                            <SettingsSection title="API Security" description="Manage API key policies">
                                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100 mb-4">
                                    <div className="flex items-start space-x-3">
                                        <i className="fa-solid fa-triangle-exclamation text-yellow-600 mt-0.5"></i>
                                        <div>
                                            <h4 className="text-sm font-medium text-yellow-800">Key Rotation Recommended</h4>
                                            <p className="text-xs text-yellow-700 mt-1">Your primary encryption key hasn't been rotated in 90 days.</p>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">Rotate Keys</Button>
                            </SettingsSection>
                        </>
                    )}

                    {activeTab === 'notifications' && (
                        <SettingsSection title="Email Notifications" description="Configure automated emails">
                            <Toggle
                                label="System Alerts"
                                description="Receive emails about system health and errors"
                                checked={emailNotifications}
                                onChange={setEmailNotifications}
                            />
                            <div className="pt-4 border-t border-gray-100">
                                <Toggle
                                    label="Marketing Updates"
                                    description="Receive product updates and news"
                                    checked={false}
                                    onChange={() => { }}
                                />
                            </div>
                        </SettingsSection>
                    )}

                    {activeTab === 'api-keys' && (
                        <>
                            <SettingsSection title="Database Configuration" description="Configure your database connection string">
                                <div className="space-y-4">
                                    <Input
                                        label="Connection String"
                                        type="password"
                                        placeholder="postgresql://user:password@localhost:5432/dbname"
                                        icon={<i className="fa-solid fa-database"></i>}
                                        value={apiKeys.database_url}
                                        onChange={(e) => handleApiKeyChange('database_url', e.target.value)}
                                        error={error && activeTab === 'api-keys' && apiKeys.database_url ? error : undefined}
                                    />
                                    <p className="text-xs text-text-tertiary">Accepted formats: Leave empty for Fast Local SQLite, or enter NeonDB URL for cloud storage.</p>
                                </div>
                            </SettingsSection>

                            <SettingsSection title="AI Provider Keys" description="Manage API keys for AI models">
                                <div className="space-y-6">
                                    <Input
                                        label="OpenAI API Key"
                                        type="password"
                                        placeholder="sk-..."
                                        icon={<i className="fa-solid fa-key"></i>}
                                        value={apiKeys.openai_api_key}
                                        onChange={(e) => handleApiKeyChange('openai_api_key', e.target.value)}
                                    />
                                    <Input
                                        label="Google Gemini API Key"
                                        type="password"
                                        placeholder="AIza..."
                                        icon={<i className="fa-solid fa-key"></i>}
                                        value={apiKeys.google_api_key}
                                        onChange={(e) => handleApiKeyChange('google_api_key', e.target.value)}
                                    />
                                    <Input
                                        label="Perplexity API Key"
                                        type="password"
                                        placeholder="pplx-..."
                                        icon={<i className="fa-solid fa-key"></i>}
                                        value={apiKeys.perplexity_api_key}
                                        onChange={(e) => handleApiKeyChange('perplexity_api_key', e.target.value)}
                                    />
                                </div>
                            </SettingsSection>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
