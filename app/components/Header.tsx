'use client';

const Header = () => {
    return (
        <header className="relative z-10 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center space-y-6">
                    {/* Main Title with Enhanced Styling */}
                    <div className="relative">
                        <h1
                            className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent animate-gradient relative z-10"
                            style={{
                                background: `linear-gradient(135deg, var(--primary), var(--secondary), var(--accent))`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}
                        >
                            ✨ AI Assistant
                        </h1>
                        {/* Glowing background effect */}
                        <div
                            className="absolute inset-0 rounded-2xl blur-xl opacity-20 animate-pulse"
                            style={{
                                background: `linear-gradient(135deg, var(--primary), var(--secondary), var(--accent))`
                            }}
                        ></div>
                    </div>

                    {/* Enhanced Subtitle */}
                    <p
                        className="text-xl md:text-2xl font-medium"
                        style={{
                            color: `var(--foreground)`,
                            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                        }}
                    >
                        Your brilliant companion for creative conversations 🚀
                    </p>

                    {/* Enhanced Status Indicator */}
                    <div className="flex items-center justify-center gap-3 text-base">
                        <div
                            className="w-3 h-3 rounded-full animate-pulse shadow-lg"
                            style={{ backgroundColor: `var(--accent)` }}
                        ></div>
                        <span
                            className="font-medium"
                            style={{ color: `var(--foreground)` }}
                        >
                            🌟 Online and excited to help!
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
