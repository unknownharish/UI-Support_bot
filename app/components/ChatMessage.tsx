'use client';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
    sqlQuery?: string; // Optional SQL query for AI responses
    description?: string; // Optional description for AI responses
}

interface ChatMessageProps {
    message: Message;
    isTyping: boolean;
}

const ChatMessage = ({ message, isTyping }: ChatMessageProps) => {
    const { text, isUser, sqlQuery, description } = message;

    // Function to render text with SQL code blocks
    const renderMessageContent = (content: string) => {
        if (!content.includes('```sql')) {
            return <p className="leading-relaxed whitespace-pre-wrap">{content}</p>;
        }

        const parts = content.split(/```sql\n([\s\S]*?)\n```/);
        return (
            <div className="space-y-2">
                {parts.map((part, index) => {
                    if (index % 2 === 0) {
                        // Regular text
                        return part.trim() ? (
                            <p key={index} className="leading-relaxed whitespace-pre-wrap">
                                {part.trim()}
                            </p>
                        ) : null;
                    } else {
                        // SQL code block
                        return (
                            <div key={index} className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-400 text-xs">SQL Query</span>
                                    <button
                                        onClick={() => navigator.clipboard?.writeText(part)}
                                        className="text-gray-400 hover:text-white text-xs px-2 py-1 rounded"
                                        title="Copy to clipboard"
                                    >
                                        📋 Copy
                                    </button>
                                </div>
                                <pre className="whitespace-pre-wrap">{part}</pre>
                            </div>
                        );
                    }
                })}
            </div>
        );
    };

    if (isTyping) {
        return (
            <div className="flex items-start gap-2 animate-pulse">
                <div className="shrink-0">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-blue-100">
                        🤖
                    </div>
                </div>
                <div className="bg-gray-100 px-3 py-2 rounded-2xl rounded-tl-md">
                    <div className="flex space-x-1">
                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="shrink-0">
                <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${isUser ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
                        }`}
                >
                    {isUser ? '👤' : '🤖'}
                </div>
            </div>

            <div
                className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${isUser
                    ? 'bg-blue-500 text-white rounded-tr-md'
                    : 'bg-gray-100 text-gray-800 rounded-tl-md'
                    }`}
            >
                {renderMessageContent(text)}
            </div>
        </div>
    );
};

export default ChatMessage;
