'use client';

import AIAssistant from './components/AIAssistant';
import ErrorBoundary from './components/ErrorBoundary';

export default function Home() {
  return (
    <main
      className="min-h-screen"
      style={{
        background: 'linear-gradient(to bottom right, #eff6ff, #ffffff, #faf5ff)'
      }}
    >
      {/* Main page content */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1
            className="text-6xl font-bold bg-clip-text text-transparent mb-6"
            style={{
              background: 'linear-gradient(to right, #2563eb, #9333ea)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Welcome to Our Website
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            This is your main website content. The AI assistant is available as a chat widget in the bottom right corner.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">Fast & Reliable</h3>
              <p className="text-gray-600">Lightning-fast performance with 99.9% uptime guarantee.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Beautiful Design</h3>
              <p className="text-gray-600">Stunning, modern interfaces that your users will love.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Secure</h3>
              <p className="text-gray-600">Enterprise-grade security with end-to-end encryption.</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant Chat Widget */}
      <ErrorBoundary>
        <AIAssistant />
      </ErrorBoundary>
    </main>
  );
}
