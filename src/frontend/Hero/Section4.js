import React from 'react';
import { FiCheck } from 'react-icons/fi';

const PricingSection = () => {
  return (
    <section id="pricing" className="py-32 bg-primary relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-outfit mb-6 text-white">
            Pay once, <span className="text-sky-400">use forever</span>
          </h2>
          <p className="max-w-2xl mx-auto text-text-secondary text-lg">
            Choose the plan that fits your needs. No hidden fees, just pure AI-powered shopping intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Standard Plan */}
          <div className="p-10 rounded-[2.5rem] glass glass-hover relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full -mr-16 -mt-16 transition-all group-hover:bg-sky-500/10"></div>
            
            <h3 className="text-2xl font-bold font-outfit text-white mb-2">Standard</h3>
            <p className="text-text-secondary text-sm mb-8">1 license for only 1 activation</p>
            
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-5xl font-bold text-white font-outfit">$29</span>
              <span className="text-xl text-text-secondary line-through opacity-50">$39</span>
            </div>

            <button className="w-full py-4 glass text-white font-bold rounded-2xl border-white/10 hover:bg-white/5 transition-all mb-10">
              Buy Now
            </button>

            <ul className="space-y-4">
              {['Lifetime access', 'All AI features', 'Use your own OpenAI key'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-text-secondary">
                  <div className="w-5 h-5 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 flex-shrink-0">
                    <FiCheck className="text-xs" />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Extended Plan */}
          <div className="p-10 rounded-[2.5rem] glass glass-hover border-sky-400/30 relative overflow-hidden group shadow-2xl shadow-sky-500/10">
            <div className="absolute top-6 right-6 px-4 py-1.5 bg-sky-500/10 border border-sky-500/20 rounded-full">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Most Popular</span>
            </div>
            
            <h3 className="text-2xl font-bold font-outfit text-white mb-2">Extended</h3>
            <p className="text-text-secondary text-sm mb-8">1 license for up to 3 activations</p>
            
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-5xl font-bold text-white font-outfit">$39</span>
              <span className="text-xl text-text-secondary line-through opacity-50">$59</span>
            </div>

            <button className="w-full py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-sky-500/25 mb-10">
              Buy Now
            </button>

            <ul className="space-y-4">
              {['Lifetime access', 'All AI features', 'Use your own OpenAI key', 'Premium support'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-white/90">
                  <div className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center text-white flex-shrink-0">
                    <FiCheck className="text-xs" />
                  </div>
                  <span className="text-sm font-semibold">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[800px] h-1 bg-gradient-to-r from-transparent via-sky-500/20 to-transparent"></div>
    </section>
  );
};

export default PricingSection;

