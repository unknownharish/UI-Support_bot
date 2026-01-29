'use client';

import { useState } from 'react';

interface ChatInputProps {
    onSendMessage: (message: string) => void;
    disabled?: boolean;
}

const ChatInput = ({ onSendMessage, disabled = false }: ChatInputProps) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim() && !disabled) {
            onSendMessage(inputValue.trim());
            setInputValue('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <div className="relative rounded-xl overflow-hidden border border-gray-200 focus-within:border-blue-400 transition-all duration-200">
                <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    placeholder={disabled ? "AI is typing..." : "Type your message..."}
                    className="w-full px-4 py-3 pr-12 resize-none border-none outline-none bg-white text-gray-800 text-sm placeholder:text-gray-400"
                    style={{
                        minHeight: '40px',
                        maxHeight: '80px'
                    }}
                    rows={1}
                />

                <button
                    type="submit"
                    disabled={disabled || !inputValue.trim()}
                    className="absolute right-2 bottom-2 p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                        background: disabled || !inputValue.trim() ?
                            '#e5e7eb' :
                            'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                    }}
                >
                    <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                    </svg>
                </button>
            </div>
        </form>
    );
};

export default ChatInput;
