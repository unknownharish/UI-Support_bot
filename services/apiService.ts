import { API_ROUTES } from '@/constants/api_routes';

// Types for API requests and responses
export interface ChatRequest {
    question: string;
}

export interface ChatResponse {
    answer: string;
    description: string;
}

export class ApiError extends Error {
    public status?: number;

    constructor(message: string, status?: number) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

// API Service class
export class ApiService {
    private static async handleResponse<T>(response: Response): Promise<T> {
        if (!response.ok) {
            const errorText = await response.text();
            throw new ApiError(
                `API Error: ${response.status} - ${errorText}`,
                response.status
            );
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return response.json();
        }

        throw new ApiError(
            'Invalid response format - expected JSON',
            response.status
        );
    }

    private static async makeRequest<T>(
        url: string,
        options: RequestInit = {}
    ): Promise<T> {
        const defaultOptions: RequestInit = {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            ...options,
        };

        try {
            console.log(`[${new Date().toISOString()}] API Request:`, {
                method: defaultOptions.method || 'GET',
                url,
                body: defaultOptions.body,
            });

            const response = await fetch(url, defaultOptions);
            const data = await this.handleResponse<T>(response);

            console.log(`[${new Date().toISOString()}] API Response:`, {
                url,
                data,
            });

            return data;
        } catch (error) {
            console.error(`[${new Date().toISOString()}] API Error:`, {
                url,
                error: error instanceof Error ? error.message : error,
            });
            throw error;
        }
    }

    // Send chat message to AI
    static async sendChatMessage(message: string): Promise<ChatResponse> {
        const requestBody: ChatRequest = { question: message };

        return this.makeRequest<ChatResponse>(API_ROUTES.ASK_QUESTION, {
            method: 'POST',
            body: JSON.stringify(requestBody),
        });
    }
}

// Utility function to handle API errors gracefully
export const handleApiError = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }

    if (typeof error === 'object' && error !== null && 'message' in error) {
        return String((error as any).message);
    }

    return 'An unexpected error occurred. Please try again.';
};

export default ApiService;
