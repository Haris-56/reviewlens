import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/navbar';
import { 
  FiSearch, FiSliders, 
  FiArrowRight, FiFilter, FiCheckCircle, FiAlertCircle, 
  FiGrid, FiList, FiChevronRight, FiBox 
} from 'react-icons/fi';

const ProductDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSidebar, setShowSidebar] = useState(false);
  const [dynamicStats, setDynamicStats] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    if (query) setSearchTerm(query);
  }, []);

  const categories = ['All', 'Electronics', 'Laptops', 'Smartphones', 'Audio', 'Accessories', 'Fashion', 'Premium Tech'];

  useEffect(() => {
    fetchStats();
    fetchProducts();
  }, [selectedCategory, searchTerm, currentPage]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      setDynamicStats(data);
    } catch (err) {
      console.error('Stats fetch error:', err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/products?category=${selectedCategory}&search=${searchTerm}&page=${currentPage}&limit=12`);
      const data = await response.json();
      setProducts(data.products || []);
      setTotalPages(data.pages || 1);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      setCurrentPage(1);
      fetchProducts();
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white">
      <Navbar />
      
      <div className="flex pt-20 h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className={`${showSidebar ? 'w-64' : 'w-0'} transition-all duration-300 border-r border-white/5 bg-[#0a0f1e]/50 backdrop-blur-xl overflow-hidden flex flex-col`}>
          <div className="p-6 space-y-8 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <FiFilter className="text-sky-400" /> Filters
                </h3>
            </div>

            <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Categories</p>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                        className={`w-full flex items-center justify-between px-4 py-2 rounded-xl text-sm transition-all ${
                            selectedCategory === cat 
                            ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' 
                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                        }`}
                    >
                        {cat}
                        {selectedCategory === cat && <FiCheckCircle size={14} />}
                    </button>
                ))}
            </div>

            <div className="glass rounded-2xl p-4 mt-8">
                <p className="text-xs text-slate-500 mb-2">Total Insights</p>
                <p className="text-2xl font-bold text-gradient">{dynamicStats?.totalProducts || '0'}+</p>
                <p className="text-[10px] text-emerald-400 mt-1">● Live Data Tracking</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 tech-grid">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-extrabold flex items-center gap-3 font-outfit">
                            Market <span className="text-gradient">Intelligence</span>
                        </h2>
                        <p className="text-slate-400 text-sm">Real-time comparison across Amazon, Daraz, and eBay</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative group flex-1">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
                            <input 
                                type="text" 
                                placeholder="Search products..."
                                className="bg-[#0a0f1e] border border-white/10 rounded-2xl py-3 pl-12 pr-6 outline-none focus:border-sky-500/50 w-full transition-all shadow-inner"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleSearch}
                            />
                        </div>
                        <button 
                            onClick={() => setShowSidebar(!showSidebar)}
                            className={`p-3 rounded-2xl border transition-all ${showSidebar ? 'bg-sky-500/10 border-sky-500/20 text-sky-400' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                        >
                            <FiSliders />
                        </button>
                    </div>
                </div>

                {/* Grid Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <p className="text-sm text-slate-400">Showing <span className="text-white font-bold">{products.length}</span> verified results</p>
                    <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl">
                        <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}>
                            <FiGrid size={18} />
                        </button>
                        <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}>
                            <FiList size={18} />
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1,2,3,4,5,6].map(i => <div key={i} className="glass rounded-3xl h-[400px] animate-pulse"></div>)}
                    </div>
                ) : products.length > 0 ? (
                    <>
                        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-4"}>
                            {products.map(p => (
                                <div key={p._id} className={`group glass rounded-3xl overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:border-sky-500/30 shadow-2xl ${viewMode === 'list' ? 'flex items-center h-32' : ''}`}>
                                    <div className={`relative bg-white/5 flex items-center justify-center p-6 ${viewMode === 'list' ? 'w-48 h-full border-r border-white/5' : 'h-56'}`}>
                                        {p.imageUrl ? (
                                            <img 
                                                src={p.imageUrl} 
                                                alt={p.title} 
                                                onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400'}
                                                className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500" 
                                            />
                                        ) : (
                                            <div className="text-slate-600"><FiBox size={48} /></div>
                                        )}
                                    </div>

                                    <div className="p-6 space-y-4 flex-1">
                                        <div className="space-y-1">
                                            <p className="text-[10px] text-sky-400 font-bold uppercase tracking-widest">{p.category}</p>
                                            <h3 className="font-bold text-lg line-clamp-2 leading-tight group-hover:text-sky-400 transition-colors">{p.title}</h3>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-500">Starting from</span>
                                            <span className="text-xl font-black text-white">{p.platformPrices?.amazom || p.platformPrices?.daraz || p.platformPrices?.ebay}</span>
                                        </div>
                                        <button 
                                            onClick={() => navigate(`/product/${p._id}`)}
                                            className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-sky-500 hover:border-sky-400 transition-all font-bold text-sm"
                                        >
                                            View Comparison <FiArrowRight />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination - OUTSIDE the map */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-4 mt-16 pb-10">
                                <button 
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    disabled={currentPage === 1}
                                    className="p-4 rounded-2xl glass border-white/5 disabled:opacity-30 hover:bg-white/5 transition-all text-sky-400"
                                >
                                    <FiChevronRight className="rotate-180" />
                                </button>
                                <span className="font-bold text-slate-400 font-outfit uppercase tracking-widest text-xs text-center">
                                    Page <span className="text-white">{currentPage}</span> of <span className="text-white">{totalPages}</span>
                                </span>
                                <button 
                                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                    disabled={currentPage === totalPages}
                                    className="p-4 rounded-2xl glass border-white/5 disabled:opacity-30 hover:bg-white/5 transition-all text-sky-400"
                                >
                                    <FiChevronRight />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 space-y-6 glass rounded-3xl">
                        <FiAlertCircle size={64} className="text-slate-600" />
                        <h3 className="text-2xl font-bold">No items found</h3>
                    </div>
                )}
            </div>
        </main>
      </div>
    </div>
  );
};

export default ProductDashboard;
