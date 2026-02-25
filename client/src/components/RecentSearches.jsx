import React from 'react';
import { X, Search } from 'lucide-react';

const searchedItems = [
  {
    id: 1,
    query: "Oversized T-shirts",
    results: "120+ Items",
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    query: "Slim Fit Blue Denims",
    results: "85 Items",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    query: "Cargo Pants Olive",
    results: "45 Items",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=400"
  }
];

const RecentSearches = () => {
  return (
    <section className="w-full bg-gray-50 dark:bg-zinc-900/50 transition-colors duration-300 py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Search size={18} className="text-gray-400" />
            <h2 className="text-sm md:text-base font-bold tracking-tight text-black dark:text-white uppercase">
              Based on your recent searches
            </h2>
          </div>
          <button className="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-1">
            <X size={12} /> Clear All
          </button>
        </div>

        {/* Search Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {searchedItems.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center gap-4 bg-white dark:bg-zinc-900 p-3 border border-gray-100 dark:border-zinc-800 hover:shadow-md transition-all cursor-pointer group"
            >
              {/* Thumbnail */}
              <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.query} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="flex-grow">
                <h3 className="text-sm font-bold text-black dark:text-white leading-tight">
                  {item.query}
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  {item.results}
                </p>
              </div>

              {/* Arrow Indicator */}
              <div className="text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors">
                <Search size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentSearches;