import React, { useState, useRef, useEffect } from 'react';
import {
    Plus, Send, MessageSquare, Sparkles,
    BarChart3, FileText, Users, Lightbulb, Bot, User
} from 'lucide-react';
import '../../styles/aichat.css';

const AI_RESPONSES = [
    "Based on your current financial data, I can see that your revenue has increased by 12.5% compared to last month. The main contributors are the consulting services and product sales divisions.",
    "I've analyzed the recent trends across your departments. HR has seen a 15% improvement in employee satisfaction scores, while the operations team has reduced processing time by 20%.",
    "Looking at the accounts receivable aging report, you have $34,500 in outstanding invoices. I'd recommend following up on invoices older than 30 days to improve your cash flow position.",
    "Your cash position is healthy at $210,000. Based on upcoming payables and expected receivables, I project you'll maintain a positive cash flow for the next 3 months.",
    "I can help you generate that report. Based on the current data, your top 5 customers by revenue are contributing 65% of total income. Would you like me to break this down further?",
];

const SUGGESTED_PROMPTS = [
    { icon: BarChart3, text: "Show me a summary of this month's financial performance" },
    { icon: FileText, text: "Generate an accounts receivable aging report" },
    { icon: Users, text: "What are the latest HR metrics and trends?" },
    { icon: Lightbulb, text: "Suggest ways to improve cash flow" },
];

const AIChat = () => {
    const [conversations, setConversations] = useState([
        { id: 1, title: 'Financial Overview', time: 'Today', messages: [] },
        { id: 2, title: 'HR Department Analysis', time: 'Yesterday', messages: [] },
        { id: 3, title: 'Cash Flow Projection', time: '2 days ago', messages: [] },
    ]);
    const [activeConv, setActiveConv] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const getTimeNow = () => {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const simulateAIResponse = (userMessage) => {
        setIsTyping(true);
        const delay = 1200 + Math.random() * 1000;
        setTimeout(() => {
            const aiText = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
            setMessages(prev => [...prev, { role: 'ai', text: aiText, time: getTimeNow() }]);
            setIsTyping(false);
        }, delay);
    };

    const handleSend = () => {
        const text = inputValue.trim();
        if (!text) return;

        const userMsg = { role: 'user', text, time: getTimeNow() };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        // If no active conversation, create one
        if (!activeConv) {
            const newConv = {
                id: Date.now(),
                title: text.length > 35 ? text.substring(0, 35) + '...' : text,
                time: 'Just now',
                messages: [],
            };
            setConversations(prev => [newConv, ...prev]);
            setActiveConv(newConv.id);
        }

        simulateAIResponse(text);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleNewChat = () => {
        setActiveConv(null);
        setMessages([]);
        setInputValue('');
        inputRef.current?.focus();
    };

    const handleSelectConv = (conv) => {
        setActiveConv(conv.id);
        setMessages([]);
        inputRef.current?.focus();
    };

    const handlePromptClick = (promptText) => {
        setInputValue(promptText);
        setTimeout(() => {
            inputRef.current?.focus();
        }, 50);
    };

    return (
        <div className="ai-chat-wrapper">
            {/* Sidebar */}
            <div className="chat-sidebar">
                <div className="chat-sidebar-header">
                    <button className="new-chat-btn" onClick={handleNewChat}>
                        <Plus size={18} />
                        New Chat
                    </button>
                </div>
                <div className="chat-list">
                    {conversations.map(conv => (
                        <button
                            key={conv.id}
                            className={`chat-list-item ${activeConv === conv.id ? 'active' : ''}`}
                            onClick={() => handleSelectConv(conv)}
                        >
                            <MessageSquare size={16} />
                            <span className="chat-item-title">{conv.title}</span>
                            <span className="chat-item-time">{conv.time}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Chat */}
            <div className="chat-main">
                <div className="chat-main-header">
                    <h2>
                        <Sparkles size={18} style={{ color: '#7c3aed' }} />
                        MIS AI Assistant
                    </h2>
                    <span className="ai-badge">
                        <Bot size={12} />
                        AI Powered
                    </span>
                </div>

                {messages.length === 0 && !isTyping ? (
                    <div className="chat-empty-state">
                        <div className="chat-empty-icon">
                            <Sparkles size={32} style={{ color: '#7c3aed' }} />
                        </div>
                        <h2>How can I help you today?</h2>
                        <p>Ask me anything about your business data, reports, analytics, or get suggestions to improve performance.</p>
                        <div className="suggested-prompts">
                            {SUGGESTED_PROMPTS.map((prompt, idx) => (
                                <button
                                    key={idx}
                                    className="prompt-card"
                                    onClick={() => handlePromptClick(prompt.text)}
                                >
                                    <prompt.icon size={18} className="prompt-card-icon" />
                                    {prompt.text}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="chat-messages">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message ${msg.role}`}>
                                <div className="message-avatar">
                                    {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                                </div>
                                <div>
                                    <div className="message-bubble">{msg.text}</div>
                                    <div className="message-time">{msg.time}</div>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="typing-indicator">
                                <div className="message-avatar" style={{
                                    width: 32, height: 32, minWidth: 32,
                                    borderRadius: '50%', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                    background: 'linear-gradient(135deg, var(--primary), #7c3aed)',
                                    color: '#fff'
                                }}>
                                    <Bot size={16} />
                                </div>
                                <div className="typing-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                )}

                {/* Input Area */}
                <div className="chat-input-area">
                    <div className="chat-input-box">
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Ask the AI assistant anything..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <button
                            className="send-btn"
                            onClick={handleSend}
                            disabled={!inputValue.trim() || isTyping}
                        >
                            <Send size={16} />
                        </button>
                    </div>
                    <p className="chat-input-hint">
                        Press <kbd>Enter</kbd> to send • AI responses are simulated for demo purposes
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AIChat;
