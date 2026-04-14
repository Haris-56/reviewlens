import React from 'react';
import { FiSearch, FiCpu, FiTrendingUp, FiMessageSquare, FiLayers, FiBox } from 'react-icons/fi';

const features = [
  {
    title: 'Multi-Platform Search',
    description: 'Search across Amazon, Daraz, Shopify and more platforms simultaneously',
    icon: <FiSearch />,
  },
  {
    title: 'AI-Powered Analysis',
    description: 'Advanced sentiment analysis to understand real customer opinions',
    icon: <FiCpu />,
  },
  {
    title: 'Price Tracking',
    description: 'Monitor price changes and get alerts for the best deals',
    icon: <FiTrendingUp />,
  },
  {
    title: 'Smart Chatbot',
    description: 'Ask questions in natural language and get instant product recommendations',
    icon: <FiMessageSquare />,
  },
  {
    title: 'Review Aggregation',
    description: 'All reviews from multiple sources analyzed in one place',
    icon: <FiLayers />,
  },
  {
    title: 'Smart Recommendations',
    description: 'Personalized product suggestions based on your preferences',
    icon: <FiBox />,
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-outfit mb-6">
            Powerful <span className="text-sky-400">Features</span>
          </h2>
          <p className="max-w-2xl mx-auto text-text-secondary text-lg">
            Everything you need to make informed shopping decisions, powered by artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="p-10 rounded-[2.5rem] glass glass-hover group"
            >
              <div className="w-14 h-14 bg-sky-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-sky-500/20 transition-colors">
                <span className="text-3xl text-sky-400">
                  {feature.icon}
                </span>
              </div>
              <h3 className="text-2xl font-bold font-outfit mb-4 text-white">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500/10 to-transparent -translate-y-1/2 -z-10"></div>
    </section>
  );
};

export default FeaturesSection;

