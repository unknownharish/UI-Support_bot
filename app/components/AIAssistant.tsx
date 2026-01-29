'use client';

import { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import Header from './Header';
import ThemeToggle from './ThemeToggle';
import FloatingElements from './FloatingElements';
import ApiService, { handleApiError } from '@/services/apiService';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
    sqlQuery?: string; // Optional SQL query for AI responses
    description?: string; // Optional description for AI responses
}

const AIAssistant = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hello! I'm your friendly AI assistant 🤖✨ How can I help you today?",
            isUser: false,
            timestamp: new Date(),
        },
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isConnected, setIsConnected] = useState(true); // Connection status
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);


    const handleSendMessage = async (text: string) => {
        const userMessage: Message = {
            id: Date.now().toString(),
            text,
            isUser: true,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        try {
            // Call the actual API
            const response = await ApiService.sendChatMessage(text);

            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: `Here's the SQL query for your request:\n\n\`\`\`sql\n${response.answer}\n\`\`\`\n\n${response.description}`,
                isUser: false,
                timestamp: new Date(),
                sqlQuery: response.answer,
                description: response.description,
            };

            setMessages(prev => [...prev, aiResponse]);
            setIsConnected(true); // API call successful
        } catch (error) {
            // Handle API errors gracefully
            const errorMessage = handleApiError(error);
            const errorResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: `❌ Sorry, I encountered an error: ${errorMessage}\n\nPlease check your connection and try again.`,
                isUser: false,
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, errorResponse]);
            setIsConnected(false); // Mark as disconnected
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Widget Button - Small Circle */}
            {!isChatOpen && (
                <button
                    onClick={() => setIsChatOpen(true)}
                    className="w-16 h-16 rounded-full shadow-2xl hover:scale-110 transform transition-all duration-300 flex items-center justify-center group animate-pulse hover:animate-none"
                    style={{
                        background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)'
                    }}
                >
                    {/* Chat Icon */}
                    <svg
                        className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                    </svg>
                    {/* Notification Dot */}
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                    </div>
                </button>
            )}

            {/* Chat Window */}
            {isChatOpen && (
                <div
                    className={`bg-white rounded-2xl shadow-2xl border transition-all duration-300 ${isMinimized ? 'w-80 h-16' : 'w-96 h-150'
                        }`}
                    style={{
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                        border: '1px solid #e5e7eb'
                    }}
                >
                    {/* Chat Header */}
                    <div
                        className="flex items-center justify-between p-4 rounded-t-2xl text-white cursor-pointer"
                        style={{
                            background: 'linear-gradient(to right, #3b82f6, #8b5cf6)'
                        }}
                        onClick={() => setIsMinimized(!isMinimized)}
                    >
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <span className="text-xl">🤖</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm">AI Assistant</h3>
                                <p className="text-xs opacity-90">
                                    {isConnected ? 'Online • Ready to help' : 'Connection issues'}
                                    {isTyping && ' • Thinking...'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsMinimized(!isMinimized);
                                }}
                                className="w-6 h-6 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d={isMinimized ? "M19 13H5v-2h14v2z" : "M6 9l6 6 6-6"} />
                                </svg>
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsChatOpen(false);
                                    setIsMinimized(false);
                                }}
                                className="w-6 h-6 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.3 5.71a.996.996 0 00-1.41 0L12 10.59 7.11 5.7A.996.996 0 105.7 7.11L10.59 12 5.7 16.89a.996.996 0 101.41 1.41L12 13.41l4.89 4.89a.996.996 0 001.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Chat Content - Only show when not minimized */}
                    {!isMinimized && (
                        <>
                            {/* Messages Area */}
                            <div className="flex-1 overflow-y-auto p-4 h-96 bg-gray-50">
                                <div className="space-y-4">
                                    {messages.map((message) => (
                                        <ChatMessage
                                            key={message.id}
                                            message={message}
                                            isTyping={false}
                                        />
                                    ))}

                                    {isTyping && (
                                        <ChatMessage
                                            message={{
                                                id: 'typing',
                                                text: '',
                                                isUser: false,
                                                timestamp: new Date(),
                                            }}
                                            isTyping={true}
                                        />
                                    )}

                                    <div ref={messagesEndRef} />
                                </div>
                            </div>

                            {/* Input Area */}
                            <div className="p-4 bg-white rounded-b-2xl border-t">
                                <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIAssistant;
