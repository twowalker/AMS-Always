import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom'; // 1. Link import kiya

const categoryLinks = [
  { name: "Women", slug: "women" },
  { name: "Men", slug: "men" },
  { name: "Kids", slug: "kids" },
  { name: "Electronics", slug: "electronics" },
  { name: "Accessories", slug: "accessories" },
  { name: "Grocery", slug: "grocery" },
  { name: "Furnitures", slug: "furniture" },
  { name: "Tools", slug: "tools" },
  { name: "Books", slug: "books" },
  { name: "Home & Kitchen", slug: "homekitchen" },
  { name: "Premium", slug: "premium" }
];

const CategoryBar = () => {
  return (
    <div className="w-full bg-zinc-100 dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center h-10 overflow-x-auto no-scrollbar">
        
        <button className="flex items-center gap-1.5 text-[11px] font-bold text-black dark:text-white mr-6 flex-shrink-0 hover:opacity-70 transition-opacity">
          <Menu size={16} /> ALL
        </button>

        <div className="flex items-center gap-6 whitespace-nowrap">
          {categoryLinks.map((cat, index) => (
            /* 2. div ki jagah Link ka use kiya */
            <Link 
              to={`/category/${cat.slug}`} 
              key={index} 
              className="flex items-center gap-1 group cursor-pointer"
            >
              <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors uppercase tracking-wider">
                {cat.name}
              </span>
              {(cat.name === "Women" || cat.name === "Men") && (
                <ChevronDown size={12} className="text-zinc-400 group-hover:text-black dark:group-hover:text-white" />
              )}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex-shrink-0 pl-4 hidden md:block">
            <Link to="/category/premium"> {/* Yahan bhi link de diya */}
                <span className="text-[11px] font-bold text-pink-600 dark:text-pink-400 cursor-pointer hover:underline uppercase tracking-tighter">
                    Fashion Carnival: 50-80% OFF
                </span>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;