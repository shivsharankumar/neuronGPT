import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

// API Utilities (move to separate file later)
const API_URL = 'http://localhost:8000';

const ChatPage = () => {
    const { conversationId } = useParams();
    const navigate = useNavigate();
    const { token } = useAuth(); // Get token
    const [conversations, setConversations] = useState([]);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [credits, setCredits] = useState(null);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Fetch Conversations
    useEffect(() => {
        if (!token) return;
        const headers = { 'Authorization': `Bearer ${token}` };

        fetch(`${API_URL}/conversations/`, { headers })
            .then(res => {
                if (res.status === 401) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                    return null;
                }
                return res.json();
            })
            .then(data => {
                if (data) setConversations(data);
            })
            .catch(err => console.error("Failed to fetch conversations", err));

        // Fetch Credits
        fetch(`${API_URL}/credits`, { headers })
            .then(res => {
                if (res.status === 401) {
                    // Start logout process if main fetch hasn't already
                    // No need to redirect twice, just ignore
                    return null;
                }
                return res.json();
            })
            .then(data => {
                if (data) setCredits(data.credits);
            })
            .catch(err => console.error("Failed to fetch credits", err));
    }, [token]);

    // Create New Chat
    const createNewChat = async () => {
        if (!token) return;
        try {
            const res = await fetch(`${API_URL}/conversations/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title: 'New Conversation' })
            });

            if (res.status === 401) {
                // Token invalid/expired
                navigate('/login');
                return;
            }

            if (!res.ok) throw new Error("Failed to create chat");

            const data = await res.json();
            if (data && data.id) {
                setConversations([data, ...conversations]);
                navigate(`/chat/${data.id}`);
            }
        } catch (err) {
            console.error("Failed to create chat", err);
        }
    };

    const deleteChat = async (id) => {
        if (!token) return;

        // Optimistic UI Update: Remove immediately
        const prevConversations = [...conversations];
        setConversations(conversations.filter(c => c.id !== id));
        if (Number(conversationId) === id) {
            navigate('/chat');
        }

        try {
            const res = await fetch(`${API_URL}/conversations/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.status === 401) {
                navigate('/login');
                return;
            }

            if (!res.ok && res.status !== 404) {
                // If failed (and not just "already gone"), revert UI
                console.error("Delete failed, reverting");
                setConversations(prevConversations);
            }
        } catch (err) {
            console.error("Failed to delete chat", err);
            setConversations(prevConversations);
        }
    };

    // Fetch Messages when conversationId changes
    useEffect(() => {
        if (!conversationId || conversationId === 'undefined' || !token) return;

        setLoading(true);
        fetch(`${API_URL}/conversations/${conversationId}/messages`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => {
                if (res.status === 401) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login'; // Force reload/redirect
                    return null;
                }
                if (!res.ok) throw new Error("Conversation not found");
                return res.json();
            })
            .then(data => {
                if (!data) return; // Handle 401 return null
                setMessages(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch messages", err);
                setLoading(false);
                if (err.message !== "Conversation not found") {
                    // Don't redirect for just 404, only 401 handled above
                } else {
                    navigate('/chat');
                }
            });
    }, [conversationId, navigate, token]);

    // Send Message
    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || !conversationId) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/chat/${conversationId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ role: 'user', content: userMsg.content })
            });

            if (res.status === 404) {
                navigate('/chat');
                return;
            }

            const data = await res.json();
            if (!res.ok) throw new Error("Failed to send");

            setMessages(prev => [...prev, data]);

            // Update credits
            fetch(`${API_URL}/credits`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => setCredits(data.credits));

        } catch (err) {
            console.error("Failed to send message", err);
            setMessages(prev => [...prev, { role: 'assistant', content: "Error sending message. Please try again." }]);
        } finally {
            setLoading(false);
        }
    };

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex h-screen bg-bg-light-secondary overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-lg bg-gold-primary/10 flex items-center justify-center">
                            <i className="fa-solid fa-brain text-gold-primary"></i>
                        </div>
                        <span className="font-display font-bold text-lg text-text-light-primary">Neuron</span>
                    </div>
                    <button onClick={createNewChat} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="New Chat">
                        <i className="fa-solid fa-pen-to-square text-text-light-secondary"></i>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-1">
                    {conversations.map(chat => (
                        <div key={chat.id} className="w-full flex items-center group relative">
                            <button
                                onClick={() => navigate(`/chat/${chat.id}`)}
                                className={`flex-1 text-left px-3 py-2 rounded-lg text-sm transition-colors truncate ${Number(conversationId) === chat.id
                                    ? 'bg-gold-primary/10 text-gold-dark font-medium'
                                    : 'text-text-light-secondary hover:bg-gray-50'
                                    }`}
                            >
                                <i className="fa-regular fa-message mr-2 opacity-70"></i>
                                {chat.title || `Conversation ${chat.id}`}
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (confirm('Delete this conversation?')) deleteChat(chat.id);
                                }}
                                className="absolute right-2 opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 transition-all hover:bg-red-50 rounded"
                                title="Delete Chat"
                            >
                                <i className="fa-solid fa-trash-can text-xs"></i>
                            </button>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-gray-100">
                    <button onClick={() => navigate('/admin/settings')} className="flex items-center space-x-2 text-sm text-text-light-muted hover:text-text-light-primary transition-colors w-full px-2 py-1">
                        <i className="fa-solid fa-gear w-5"></i>
                        <span>Settings</span>
                    </button>
                </div>
            </aside>

            {/* Main Chat Area */}
            <main className="flex-1 flex flex-col h-full relative">
                {!conversationId ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                        <div className="w-16 h-16 bg-gold-primary/10 rounded-full flex items-center justify-center mb-6">
                            <i className="fa-solid fa-wand-magic-sparkles text-2xl text-gold-primary"></i>
                        </div>
                        <h2 className="text-2xl font-display font-bold text-text-light-primary mb-2">Welcome to Neuron Chat</h2>
                        <p className="text-text-light-tertiary max-w-md mb-8">Select a conversation from the sidebar or start a new one to begin chatting with our advanced AI models.</p>
                        <Button onClick={createNewChat} size="lg">Start New Chat</Button>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center space-x-3">
                                <span className="font-medium text-text-light-primary">GPT-4 Turbo</span>
                                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">Online</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <button className="text-text-light-muted hover:text-text-light-primary transition-colors"><i className="fa-solid fa-magnifying-glass"></i></button>
                                <button className="text-text-light-muted hover:text-text-light-primary transition-colors"><i className="fa-solid fa-sidebar"></i></button>
                            </div>
                        </header>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-2xl rounded-2xl px-6 py-4 ${msg.role === 'user'
                                        ? 'bg-gold-primary text-white ml-12'
                                        : 'bg-white border border-gray-200 text-text-light-primary mr-12 shadow-sm'
                                        }`}>
                                        <div className="prose prose-sm max-w-none text-inherit">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    code: ({ node, inline, className, children, ...props }) => {
                                                        const match = /language-(\w+)/.exec(className || '')
                                                        return !inline && match ? (
                                                            <div className="bg-gray-800 text-white p-3 rounded-lg overflow-x-auto my-2">
                                                                <code className={className} {...props}>{children}</code>
                                                            </div>
                                                        ) : (
                                                            <code className={`${className} bg-gray-100 text-red-500 rounded px-1 py-0.5`} {...props}>
                                                                {children}
                                                            </code>
                                                        )
                                                    },
                                                    ul: ({ children }) => <ul className="list-disc ml-4 my-2">{children}</ul>,
                                                    ol: ({ children }) => <ol className="list-decimal ml-4 my-2">{children}</ol>,
                                                    li: ({ children }) => <li className="my-1">{children}</li>,
                                                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                                                    h1: ({ children }) => <h1 className="text-xl font-bold mb-2 mt-4">{children}</h1>,
                                                    h2: ({ children }) => <h2 className="text-lg font-bold mb-2 mt-3">{children}</h2>,
                                                    a: ({ children, href }) => <a href={href} className="text-blue-500 hover:underline" target="_blank" rel="noreferrer">{children}</a>
                                                }}
                                            >
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-text-light-muted rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-text-light-muted rounded-full animate-bounce delay-75"></div>
                                        <div className="w-2 h-2 bg-text-light-muted rounded-full animate-bounce delay-150"></div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6 bg-white border-t border-gray-200 shrink-0">
                            <form onSubmit={sendMessage} className="max-w-4xl mx-auto relative">
                                <div className="relative flex items-center">
                                    <button type="button" className="absolute left-4 text-text-light-muted hover:text-gold-primary transition-colors">
                                        <i className="fa-solid fa-paperclip"></i>
                                    </button>
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Message Neuron..."
                                        className="w-full bg-bg-light-secondary border border-gray-200 rounded-xl py-4 pl-12 pr-14 focus:outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary transition-all"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || loading}
                                        className="absolute right-3 p-2 bg-gold-primary text-white rounded-lg hover:bg-gold-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <i className="fa-solid fa-arrow-up"></i>
                                    </button>
                                </div>
                                <p className="text-center text-xs text-text-light-muted mt-3">
                                    AI can make mistakes. Please check important information.
                                </p>
                            </form>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
};

export default ChatPage;
