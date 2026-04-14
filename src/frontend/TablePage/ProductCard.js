import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAveragePredictions } from './APC';
import { FiBarChart2, FiStar, FiArrowRight } from 'react-icons/fi';

const ProductCard = ({ ImageURL, Title, CurrentPrice, stars, URL }) => {
  const [loading, setLoading] = useState(false);
  const { setAveragePredictions } = useAveragePredictions();
  const navigate = useNavigate();

  const renderStars = () => {
    return (
      <div className="flex items-center gap-1 mb-2">
        {Array.from({ length: 5 }, (_, i) => (
          <FiStar
            key={i}
            className={`w-4 h-4 ${i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
          />
        ))}
        <span className="text-xs font-bold text-white/40 ml-2 tracking-widest">{stars}.0</span>
      </div>
    );
  };

  const handleAnalyzeClick = async () => {
    try {
      setLoading(true);
      const response = await fetch('/scrape-reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productUrl: URL }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      
      const analyzeResponse = await fetch(
        '/analyze-reviews',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            reviews: data.reviews.reviews,
            productDetails: {
              title: Title,
              url: URL,
              imageUrl: ImageURL,
              price: CurrentPrice,
              rating: stars,
              platform: URL.includes('daraz') ? 'Daraz' : URL.includes('amazon') ? 'Amazon' : 'Other'
            }
          }),
        }
      );


      if (!analyzeResponse.ok) {
        throw new Error(`HTTP error! Status: ${analyzeResponse.status}`);
      }

      const analyzeData = await analyzeResponse.json();
      setAveragePredictions(analyzeData.averagePredictions);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group relative">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500/20 to-cyan-500/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
      <div className="relative glass glass-hover rounded-[2rem] overflow-hidden flex flex-col md:flex-row items-center p-6 border-white/5 shadow-2xl">
        {/* Product Image */}
        <div className="w-full md:w-48 h-48 md:h-40 flex-shrink-0 rounded-[1.5rem] overflow-hidden bg-black/40 mb-6 md:mb-0">
          <img
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            src={ImageURL}
            alt={Title}
          />
        </div>

        {/* Content */}
        <div className="flex-grow px-0 md:px-8 text-center md:text-left w-full">
          <div className="mb-4">
             {renderStars()}
             <h2 className="text-xl md:text-2xl font-bold text-white font-outfit line-clamp-2 leading-tight mb-2 group-hover:text-sky-400 transition-colors">
               {Title}
             </h2>
             <div className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
               {CurrentPrice}
             </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex-shrink-0 w-full md:w-auto mt-6 md:mt-0">
          <button
            onClick={handleAnalyzeClick}
            disabled={loading}
            className={`w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all active:scale-95 ${
              loading 
                ? 'bg-white/5 text-white/40 cursor-not-allowed' 
                : 'bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/25'
            }`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <FiBarChart2 className="text-xl" />
                <span>Run AI Analysis</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

