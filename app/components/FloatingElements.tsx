'use client';

const FloatingElements = () => {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {/* Enhanced Floating Geometric Shapes */}
            <div className="absolute top-20 left-10 w-20 h-20 opacity-20 animate-float" style={{ animationDelay: '0s' }}>
                <div className="w-full h-full rounded-full shadow-lg" style={{
                    background: `linear-gradient(135deg, var(--primary), var(--secondary))`,
                    filter: 'blur(0.5px)'
                }}></div>
            </div>

            <div className="absolute top-40 right-16 w-16 h-16 opacity-25 animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-full h-full rotate-45 rounded-lg shadow-lg" style={{
                    background: `linear-gradient(135deg, var(--secondary), var(--accent))`,
                    filter: 'blur(0.5px)'
                }}></div>
            </div>

            <div className="absolute bottom-32 left-20 w-12 h-12 opacity-30 animate-float" style={{ animationDelay: '2s' }}>
                <div className="w-full h-full rounded-full shadow-lg" style={{
                    background: `linear-gradient(135deg, var(--accent), var(--primary))`,
                    filter: 'blur(0.5px)'
                }}></div>
            </div>

            <div className="absolute bottom-20 right-12 w-24 h-24 opacity-15 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="w-full h-full rounded-xl rotate-12 shadow-lg" style={{
                    background: `linear-gradient(135deg, var(--primary-light), var(--secondary-light))`,
                    filter: 'blur(0.5px)'
                }}></div>
            </div>

            <div className="absolute top-60 left-1/2 w-10 h-10 opacity-25 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="w-full h-full rounded-full shadow-lg" style={{
                    background: `linear-gradient(135deg, var(--secondary-light), var(--accent-light))`,
                    filter: 'blur(0.5px)'
                }}></div>
            </div>

            {/* More Vibrant Floating Emojis */}
            <div className="absolute top-32 right-1/4 text-4xl opacity-30 animate-float" style={{ animationDelay: '2.5s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                ✨
            </div>

            <div className="absolute bottom-40 left-1/3 text-3xl opacity-25 animate-float" style={{ animationDelay: '1.8s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                🚀
            </div>

            <div className="absolute top-1/2 right-8 text-3xl opacity-20 animate-float" style={{ animationDelay: '3s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                💫
            </div>

            <div className="absolute bottom-60 right-1/3 text-3xl opacity-25 animate-float" style={{ animationDelay: '0.8s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                🎨
            </div>

            <div className="absolute top-80 left-8 text-3xl opacity-20 animate-float" style={{ animationDelay: '2.2s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                🌟
            </div>

            {/* Additional Fresh Elements */}
            <div className="absolute top-1/3 right-1/6 text-2xl opacity-20 animate-float" style={{ animationDelay: '3.5s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                🌈
            </div>

            <div className="absolute bottom-1/3 left-1/6 text-2xl opacity-20 animate-float" style={{ animationDelay: '4s', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                🦋
            </div>

            {/* Enhanced Gradient Orbs */}
            <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full opacity-10 blur-3xl animate-pulse-glow">
                <div className="w-full h-full rounded-full animate-gradient"></div>
            </div>

            <div className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full opacity-10 blur-2xl animate-pulse-glow" style={{ animationDelay: '1s' }}>
                <div className="w-full h-full rounded-full animate-gradient"></div>
            </div>

            <div className="absolute top-1/2 left-1/6 w-24 h-24 rounded-full opacity-10 blur-xl animate-pulse-glow" style={{ animationDelay: '2s' }}>
                <div className="w-full h-full rounded-full animate-gradient"></div>
            </div>

            <div className="absolute top-1/6 right-1/3 w-28 h-28 rounded-full opacity-8 blur-2xl animate-pulse-glow" style={{ animationDelay: '3s' }}>
                <div className="w-full h-full rounded-full animate-gradient"></div>
            </div>
        </div>
    );
};

export default FloatingElements;
