import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight, RefreshCw, Filter, Utensils } from 'lucide-react';
import MealCard from '../components/MealCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { mealService } from '../services/mealService';
import { staggerContainer, fadeUpVariants } from '../animations/motionVariants';

const Meals = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [isVeg, setIsVeg] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => { setDebouncedSearch(search); setPage(1); }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => mealService.getCategories(),
  });

  const dynamicCategories = ['All', ...(catData?.categories || [])];

  const queryParams = {
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(category && category !== 'All' && { category }),
    ...(isVeg && { isVeg }),
    ...(minPrice && { minPrice }),
    ...(maxPrice && { maxPrice }),
    sortBy, order, page, limit: 9,
  };

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['meals', queryParams],
    queryFn: () => mealService.getMeals(queryParams),
  });

  const meals = data?.meals || [];
  const totalPages = data?.pages || 1;
  const total = data?.total || 0;

  const clearFilters = () => {
    setSearch(''); setCategory(''); setIsVeg('');
    setMinPrice(''); setMaxPrice('');
    setSortBy('createdAt'); setOrder('desc'); setPage(1);
  };

  const hasActive = debouncedSearch || category || isVeg || minPrice || maxPrice;

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 pt-24 pb-20">
      <div className="section-container">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="section-heading mb-4 leading-tight">
              Discover <span className="gradient-text italic">Local Kitchens</span>
            </h1>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-secondary-100 dark:bg-dark-900 rounded-lg text-xs font-bold text-secondary-600 dark:text-secondary-400 uppercase tracking-widest">
                {total} Meals Available
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-secondary-300 dark:bg-secondary-700" />
              <span className="text-secondary-500 text-xs font-medium">Updated just now</span>
            </div>
          </motion.div>

          <div className="flex items-center gap-4">
             <div className="relative group min-w-[280px]">
                <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-secondary-400 group-focus-within:text-primary-500 transition-colors" />
                <input
                  type="text"
                  placeholder="What would you like to eat?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-secondary-50 dark:bg-dark-900 border border-secondary-200 dark:border-secondary-800 
                             focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all font-medium text-sm"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-secondary-200 dark:bg-dark-800 text-secondary-500 hover:text-secondary-900 transition-colors">
                    <X size={14} />
                  </button>
                )}
             </div>
             
             <button
               onClick={() => setShowFilters(!showFilters)}
               className={`p-4 rounded-2xl border transition-all relative ${
                 showFilters 
                   ? 'bg-primary-500 border-primary-500 text-white shadow-glow' 
                   : 'bg-white dark:bg-dark-900 border-secondary-200 dark:border-secondary-800 text-secondary-600 dark:text-secondary-400 hover:border-primary-500/50'
               }`}
             >
               <SlidersHorizontal size={20} />
               {hasActive && !showFilters && (
                 <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 border-2 border-white dark:border-dark-950 rounded-full" />
               )}
             </button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-secondary-50 dark:bg-dark-900/50 border border-secondary-200 dark:border-secondary-800 rounded-[2.5rem] p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.15em] text-secondary-500 ml-1">Sort By</label>
                    <select
                      value={`${sortBy}-${order}`}
                      onChange={(e) => { const [s, o] = e.target.value.split('-'); setSortBy(s); setOrder(o); setPage(1); }}
                      className="input-field"
                    >
                      <option value="createdAt-desc">Newest First</option>
                      <option value="rating-desc">Highest Rated</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.15em] text-secondary-500 ml-1">Dietary</label>
                    <select value={isVeg} onChange={(e) => { setIsVeg(e.target.value); setPage(1); }} className="input-field">
                      <option value="">All Diets</option>
                      <option value="true">Pure Vegetarian 🥦</option>
                      <option value="false">Non-Vegetarian 🍗</option>
                    </select>
                  </div>

                  <div className="space-y-3 lg:col-span-2">
                    <label className="text-xs font-black uppercase tracking-[0.15em] text-secondary-500 ml-1">Price Range (₹)</label>
                    <div className="flex items-center gap-4">
                      <input type="number" placeholder="Min" value={minPrice} onChange={(e) => { setMinPrice(e.target.value); setPage(1); }} className="input-field" />
                      <div className="w-4 h-px bg-secondary-300 dark:bg-secondary-700" />
                      <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setPage(1); }} className="input-field" />
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-800 flex items-center justify-between">
                  <div className="flex gap-2">
                    {hasActive && (
                      <button onClick={clearFilters} className="text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 px-6 py-2.5 rounded-xl transition-all flex items-center gap-2">
                        <RefreshCw size={16} /> Reset All Filters
                      </button>
                    )}
                  </div>
                  <button onClick={() => setShowFilters(false)} className="btn-primary !py-2.5 !px-8 text-sm">
                    Apply Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category bar */}
        <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary-100 dark:bg-dark-900 rounded-xl text-secondary-500 shrink-0">
            <Filter size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Cuisines</span>
          </div>
          {dynamicCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategory(cat === 'All' ? '' : cat); setPage(1); }}
              className={`shrink-0 px-6 py-2.5 rounded-xl text-xs font-bold transition-all border tracking-wide
                ${(cat === 'All' && !category) || category === cat
                  ? 'bg-secondary-900 dark:bg-white text-white dark:text-secondary-900 border-secondary-900 dark:border-white shadow-lg'
                  : 'bg-white dark:bg-dark-900 border-secondary-200 dark:border-secondary-800 text-secondary-500 dark:text-secondary-400 hover:border-primary-500/50 hover:text-primary-500'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Section */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[450px] skeleton" />
            ))}
          </div>
        ) : meals.length > 0 ? (
          <>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {meals.map((meal, i) => (
                <MealCard key={meal._id} meal={meal} index={i} />
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-20 flex flex-col items-center gap-6">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setPage((p) => Math.max(1, p - 1))} 
                    disabled={page === 1} 
                    className="w-14 h-14 rounded-2xl bg-white dark:bg-dark-900 border border-secondary-200 dark:border-secondary-800 flex items-center justify-center text-secondary-600 dark:text-secondary-400 hover:border-primary-500 hover:text-primary-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-12 h-12 rounded-2xl text-sm font-bold transition-all ${
                          page === i + 1 
                            ? 'bg-primary-500 text-white shadow-glow' 
                            : 'bg-secondary-50 dark:bg-dark-800 text-secondary-500 hover:bg-secondary-100'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))} 
                    disabled={page === totalPages || isFetching} 
                    className="w-14 h-14 rounded-2xl bg-white dark:bg-dark-900 border border-secondary-200 dark:border-secondary-800 flex items-center justify-center text-secondary-600 dark:text-secondary-400 hover:border-primary-500 hover:text-primary-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
                <p className="text-secondary-500 text-xs font-bold uppercase tracking-widest">
                  Showing page {page} of {totalPages}
                </p>
              </div>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32 bg-secondary-50 dark:bg-dark-900/50 rounded-[3rem] border border-dashed border-secondary-200 dark:border-secondary-800"
          >
            <div className="w-24 h-24 bg-secondary-100 dark:bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-8">
              <Utensils size={40} className="text-secondary-300" />
            </div>
            <h3 className="text-2xl font-display font-bold text-secondary-900 dark:text-white mb-4">No meals match your criteria</h3>
            <p className="text-secondary-500 dark:text-secondary-400 mb-10 max-w-md mx-auto">We couldn't find any homemade meals that match your current filters. Try resetting them to see more delicious options.</p>
            <button onClick={clearFilters} className="btn-primary !px-10 flex items-center gap-2 mx-auto">
              <RefreshCw size={18} /> Reset All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Meals;

