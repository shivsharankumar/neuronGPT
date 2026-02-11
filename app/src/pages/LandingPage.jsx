import React from 'react';
import Button from '../components/ui/Button';

const LandingPage = () => {
    return (
        <div className="pt-[72px]">
            {/* Hero Section */}
            <section id="hero" className="relative min-h-[800px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 mesh-bg-light bg-bg-light-primary">
                    <div className="absolute inset-0 animate-mesh opacity-20">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-primary rounded-full blur-3xl opacity-15"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-400 rounded-full blur-3xl opacity-10"></div>
                    </div>
                </div>

                <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-20 py-24 text-center">
                    <div className="animate-fade-in-up space-y-8">
                        <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight text-text-light-primary">
                            One Interface. <br />
                            <span className="gradient-shimmer bg-clip-text text-transparent">Every AI Model.</span>
                        </h1>

                        <p className="text-xl text-text-light-tertiary max-w-3xl mx-auto leading-relaxed">
                            Access GPT-4, UX Pilot, Gemini, Llama, DALL-E and 50+ AI models through one beautiful, intelligent platform. No more switching between apps.
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 pt-6">
                            <Button size="lg" className="w-full md:w-auto shadow-lg">Start Free</Button>
                            <Button variant="outline" size="lg" className="w-full md:w-auto flex items-center justify-center space-x-2 bg-white">
                                <i className="fa-solid fa-play text-sm"></i>
                                <span>Watch Demo</span>
                            </Button>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 pt-12">
                            {[
                                { icon: 'fa-solid fa-layer-group', text: '50+ AI Models' },
                                { icon: 'fa-solid fa-circle-check', text: '99.9% Uptime' },
                                { icon: 'fa-solid fa-building', text: 'Enterprise Ready' }
                            ].map((item, index) => (
                                <div key={index} className="flex items-center space-x-2 bg-white px-6 py-3 rounded-full border border-gold-primary/20 shadow-sm">
                                    <i className={`${item.icon} text-gold-primary text-sm`}></i>
                                    <span className="text-sm text-text-light-secondary">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 animate-float">
                        <div className="bg-white rounded-2xl border border-gold-primary/20 p-2 shadow-2xl max-w-5xl mx-auto">
                            <div className="bg-bg-light-secondary rounded-xl overflow-hidden">
                                <div className="h-8 bg-bg-light-tertiary flex items-center px-4 space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <i className="fa-solid fa-comments text-gold-primary"></i>
                                            <span className="text-sm text-text-light-secondary">Chat Mode</span>
                                        </div>
                                        <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gold-primary/20">
                                            <i className="fa-solid fa-robot text-gold-primary text-sm"></i>
                                            <span className="text-sm text-text-light-secondary">GPT-4</span>
                                            <i className="fa-solid fa-chevron-down text-text-light-muted text-xs"></i>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="bg-white rounded-lg p-4 text-left border border-gold-primary/10">
                                            <p className="text-sm text-text-light-secondary">Explain quantum computing in simple terms</p>
                                        </div>
                                        <div className="bg-gold-primary/5 border border-gold-primary/20 rounded-lg p-4 text-left">
                                            <p className="text-sm text-text-light-secondary">Quantum computing uses quantum mechanics principles like superposition and entanglement to process information...</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section id="features" className="py-24 bg-bg-light-primary">
                <div className="max-w-[1280px] mx-auto px-6 md:px-20">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-text-light-primary">Why Neuron Chat?</h2>
                        <p className="text-xl text-text-light-tertiary max-w-2xl mx-auto">Everything you need to supercharge your AI workflow in one intelligent platform</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: 'fa-solid fa-route', title: 'Intelligent Router', desc: 'Our AI analyzes your request and automatically selects the best model. GPT-4 for reasoning, UX Pilot for writing, Gemini for analysis.' },
                            { icon: 'fa-solid fa-coins', title: 'Unified Credits', desc: 'One credit balance for all models. Clear pricing per token. No surprise bills or complex calculations.' },
                            { icon: 'fa-solid fa-code', title: 'Code Mode', desc: 'Syntax highlighting, code execution, debugging assistance. Optimized for UX Pilot 3.5 and GPT-4 Turbo.' },
                            { icon: 'fa-solid fa-book-open', title: 'Research Mode', desc: 'Web search with citations. Perplexity-powered deep research. Perfect for fact-checking and reports.' },
                            { icon: 'fa-solid fa-image', title: 'Image Generation', desc: 'DALL-E 3, Stable Diffusion XL, and more. Create, edit, and upscale images with natural language.' },
                            { icon: 'fa-solid fa-users', title: 'Team Workspaces', desc: 'Shared conversations, role-based access, SSO integration. Built for enterprise collaboration.' },
                        ].map((feature, i) => (
                            <div key={i} className="bg-white rounded-2xl p-8 border border-gold-primary/10 card-hover shadow-sm">
                                <div className="w-14 h-14 bg-gold-primary/10 rounded-xl flex items-center justify-center mb-6">
                                    <i className={`${feature.icon} text-gold-primary text-2xl`}></i>
                                </div>
                                <h3 className="font-display text-2xl font-semibold mb-3 text-text-light-primary">{feature.title}</h3>
                                <p className="text-text-light-tertiary leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section (Simplified from HTML) */}
            <section id="pricing" className="py-24 bg-bg-light-secondary">
                <div className="max-w-[1280px] mx-auto px-6 md:px-20">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-text-light-primary">Simple, Transparent Pricing</h2>
                        <p className="text-xl text-text-light-tertiary max-w-2xl mx-auto mb-8">Choose the plan that fits your needs.</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        <div className="bg-white rounded-2xl p-8 border border-gold-primary/10 shadow-sm card-hover">
                            <h3 className="font-display text-2xl font-bold mb-2 text-text-light-primary">Free</h3>
                            <div className="mb-6"><span className="text-5xl font-bold text-text-light-primary">$0</span></div>
                            <Button variant="white" className="w-full">Get Started</Button>
                        </div>
                        <div className="bg-white rounded-2xl p-8 border border-gold-primary/10 shadow-sm card-hover">
                            <h3 className="font-display text-2xl font-bold mb-2 text-text-light-primary">Starter</h3>
                            <div className="mb-6"><span className="text-5xl font-bold text-text-light-primary">$9.99</span></div>
                            <Button variant="white" className="w-full">Get Started</Button>
                        </div>
                        <div className="bg-gradient-to-b from-gold-primary to-gold-dark rounded-2xl p-8 relative overflow-hidden shadow-xl transform md:-translate-y-4">
                            <div className="absolute top-4 right-4 bg-white text-gold-dark text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
                            <h3 className="font-display text-2xl font-bold mb-2 text-white">Pro</h3>
                            <div className="mb-6"><span className="text-5xl font-bold text-white">$29.99</span></div>
                            <Button className="w-full bg-white text-gold-dark hover:bg-opacity-90">Get Started</Button>
                        </div>
                        <div className="bg-white rounded-2xl p-8 border border-gold-primary/10 shadow-sm card-hover">
                            <h3 className="font-display text-2xl font-bold mb-2 text-text-light-primary">Team</h3>
                            <div className="mb-6"><span className="text-5xl font-bold text-text-light-primary">$49.99</span></div>
                            <Button variant="white" className="w-full">Contact Sales</Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Models Section */}
            <section id="models" className="py-24 bg-bg-light-primary">
                <div className="max-w-[1280px] mx-auto px-6 md:px-20 text-center">
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-text-light-primary">Supported Models</h2>
                    <p className="text-xl text-text-light-tertiary max-w-2xl mx-auto mb-12">Access the world's most powerful AI models.</p>
                    <div className="grid md:grid-cols-4 gap-6">
                        {['GPT-4o', 'Gemini 1.5 Pro', 'Claude 3 Opus', 'Llama 3'].map((model) => (
                            <div key={model} className="bg-white p-6 rounded-xl shadow-sm border border-gold-primary/10">
                                <span className="font-bold text-lg text-text-light-primary">{model}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* API Section */}
            < section id="api" className="py-24 bg-bg-light-secondary" >
                <div className="max-w-[1280px] mx-auto px-6 md:px-20">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1 space-y-6">
                            <h2 className="font-display text-4xl font-bold text-text-light-primary">Developer API</h2>
                            <p className="text-lg text-text-light-tertiary">Integrate Neuron's intelligence into your own applications with our unified API SDK.</p>
                            <Button variant="primary">Read Documentation</Button>
                        </div>
                        <div className="flex-1 bg-gray-900 p-6 rounded-lg shadow-xl overflow-hidden">
                            <pre className="text-green-400 text-sm overflow-x-auto">
                                {`curl -X POST https://api.neuron.ai/v1/chat \\
  -H "Authorization: Bearer YOUR_KEY" \\
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`}
                            </pre>
                        </div>
                    </div>
                </div>
            </section >

            {/* Blog Section */}
            < section id="blog" className="py-24 bg-bg-light-primary" >
                <div className="max-w-[1280px] mx-auto px-6 md:px-20 text-center">
                    <h2 className="font-display text-4xl font-bold mb-12 text-text-light-primary">Latest Updates</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 text-left">
                                <div className="h-48 bg-gray-200"></div>
                                <div className="p-6">
                                    <span className="text-xs font-bold text-gold-primary uppercase">Product</span>
                                    <h3 className="font-bold text-xl mt-2 mb-2">Introducing Neuron 2.0</h3>
                                    <p className="text-gray-500 text-sm">Learn about the new features and improvements in our latest release.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >
        </div >
    );
};

export default LandingPage;
