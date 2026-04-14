import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { useLocation } from 'react-router-dom';
import { FiSearch, FiLoader, FiChevronDown, FiAlertCircle } from 'react-icons/fi';

export default function TablePage() {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visibleProducts, setVisibleProducts] = useState(5);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const term = searchParams.get('searchTerm');

    if (term) {
      setSearchTerm(term);
      handleSearchClick(term);
    }
  }, [location.search]);

  const handleLoadMore = () => {
    setVisibleProducts((prevVisibleProducts) => prevVisibleProducts + 5);
  };

  const handleSearchClick = async (term) => {
    if (!term) return;
    setLoading(true);
  
    try {
      const response = await fetch('/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ searchTerm: term }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products || []);

    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const visibleProductsArray = Array.isArray(products)
    ? products.slice(0, visibleProducts)
    : [];

  return (
    <div className="min-h-screen bg-primary text-white tech-grid relative overflow-hidden pt-28 pb-20">
      {/* Background Glows */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-sky-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container px-6 mx-auto relative z-10">
        {/* Simplified Search Bar for Table Page */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/20 to-cyan-500/20 rounded-[1.5rem] blur opacity-25 group-focus-within:opacity-50 transition duration-500"></div>
            <div className="relative flex items-center bg-bg-secondary border border-white/10 rounded-[1.5rem] p-1.5 focus-within:border-sky-500/30 transition-all shadow-xl">
              <div className="pl-5 text-white/30">
                <FiSearch size={20} />
              </div>
              <input
                type="text"
                placeholder="Search another product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearchClick(searchTerm)}
                className="w-full bg-transparent border-none focus:ring-0 text-white px-4 py-3 placeholder:text-white/20 font-medium"
              />
              <button
                onClick={() => handleSearchClick(searchTerm)}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-all active:scale-95 border border-white/5"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
             <div className="w-2 h-8 bg-sky-500 rounded-full"></div>
             <h2 className="text-2xl font-bold font-outfit">
               Search Results
             </h2>
             <span className="text-sm font-bold text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/5">
               {products.length} found
             </span>
          </div>
          
          <p className="text-sm text-text-secondary font-medium">
            Showing {visibleProductsArray.length} of {products.length} analyzed items
          </p>
        </div>

        {/* Main Content Area */}
        <div className="max-w-5xl mx-auto space-y-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-[2.5rem] border border-white/5">
              <FiLoader className="w-12 h-12 text-sky-500 animate-spin mb-6" />
              <p className="text-text-secondary font-medium animate-pulse">Intelligently gathering product data...</p>
            </div>
          ) : visibleProductsArray.length > 0 ? (
            <>
              {visibleProductsArray.map((product, index) => (
                <ProductCard {...product} key={index} URL={product.URL} />
              ))}

              {visibleProductsArray.length < products.length && (
                <div className="text-center pt-8">
                  <button
                    onClick={handleLoadMore}
                    className="group inline-flex items-center gap-2 px-10 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all active:scale-95 shadow-xl"
                  >
                    <span>Load More Products</span>
                    <FiChevronDown className="group-hover:translate-y-1 transition-transform" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 bg-white/5 rounded-[2.5rem] border border-white/5">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <FiAlertCircle className="w-8 h-8 text-white/20" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Products Found</h3>
              <p className="text-text-secondary max-w-sm text-center">
                Try searching for specific model names or different keywords to get better results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

