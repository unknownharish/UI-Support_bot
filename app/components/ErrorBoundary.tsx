'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Chat Widget Error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="fixed bottom-6 right-6 z-50">
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-4 max-w-sm">
                        <div className="flex items-center space-x-2 mb-2">
                            <span className="text-red-500 text-xl">⚠️</span>
                            <h3 className="font-semibold text-red-800">Something went wrong</h3>
                        </div>
                        <p className="text-red-600 text-sm mb-3">
                            The chat widget encountered an error. Please refresh the page to try again.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                        >
                            Refresh Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
