import React from 'react';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';


const HeroSection = () => {
    const navigate = useNavigate();
    const user = sessionStorage.getItem('userEmail');

    const handleStart = () => {
        if (user) {
            navigate('/home');
        } else {
            navigate('/login');
        }
    };

    const handleChat = () => {
        if (user) {
            navigate('/ai-assistant');
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 tech-grid bg-gradient-premium">
            {/* Background Glows */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute top-1/2 -right-20 w-80 h-80 bg-cyan-400/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container px-6 mx-auto text-center relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/20 mb-8 animate-fade-in">
                    <FiZap className="text-sky-400" />
                    <span className="text-xs font-bold tracking-widest uppercase text-sky-400">AI-Powered Shopping Intelligence</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl md:text-8xl font-bold font-outfit leading-tight md:leading-tight mb-8">
                    Shop Smarter with <br />
                    <span className="text-gradient">Review Lens</span>
                </h1>

                {/* Subtext */}
                <p className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary leading-relaxed mb-12">
                    Compare prices, analyze reviews, and get AI-powered recommendations across 
                    Amazon, Daraz, Shopify and more. Make confident purchasing decisions with real-time sentiment analysis.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button 
                        onClick={handleStart}
                        className="w-full sm:w-auto px-10 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-sky-500/30 flex items-center justify-center gap-2 group active:scale-95"
                    >
                        Start Exploring
                        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                        onClick={handleChat}
                        className="w-full sm:w-auto px-10 py-4 glass text-white font-bold rounded-2xl border-white/10 hover:bg-white/5 transition-all active:scale-95"
                    >
                        Try AI Assistant
                    </button>
                </div>

                {/* Counter Grid */}
                <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                    {[
                        { label: 'Products Analyzed', value: '50K+' },
                        { label: 'Reviews Processed', value: '5M+' },
                        { label: 'Accuracy Rate', value: '98%' },
                        { label: 'Platforms', value: '10+' },
                    ].map((stat, idx) => (
                        <div key={idx} className="p-8 rounded-3xl glass glass-hover">
                            <h3 className="text-3xl font-bold mb-2 font-outfit text-white">{stat.value}</h3>
                            <p className="text-sm text-text-secondary font-medium tracking-wide">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroSection;

