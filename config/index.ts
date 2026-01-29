// Environment configuration
const isDevelopment = process.env.NODE_ENV === 'development';
const isProduction = process.env.NODE_ENV === 'production';

export const config = {
    // API Configuration
    api: {
        baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
        timeout: 30000, // 30 seconds
    },

    // App Configuration
    app: {
        name: 'AI Assistant',
        version: '1.0.0',
        isDevelopment,
        isProduction,
    },

    // Chat Configuration
    chat: {
        maxMessages: 100, // Limit message history
        typingDelayMin: 800, // Minimum typing indicator duration
        typingDelayMax: 2000, // Maximum typing indicator duration
    },

    // Debug Configuration
    debug: {
        logApiCalls: isDevelopment,
        logErrors: true,
    }
};

export default config;
