import config from '@/config';

export const baseUrl = config.api.baseUrl;

export const API_ROUTES = {
    // Ask a question
    ASK_QUESTION: `${baseUrl}/ask`,
};