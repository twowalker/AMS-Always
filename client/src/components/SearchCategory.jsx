import React from 'react';
import { ChevronDown } from 'lucide-react';

const SearchCategory = ({ selectedCategory, setSelectedCategory }) => {
  const categories = ['All', 'Mens', 'Womens', 'Kids', 'Sale'];

  return (
    <div className="relative h-full flex-shrink-0">
      <select 
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="h-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[11px] font-bold px-4 pr-8 rounded-l-full border-r border-zinc-300 dark:border-zinc-700 appearance-none cursor-pointer outline-none hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors uppercase"
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <ChevronDown 
        size={12} 
        className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500" 
      />
    </div>
  );
};

export default SearchCategory;