import React from 'react';
import { ArrowRight, Search } from 'lucide-react';

const Hero = () => {
  return (
    <section className="flex flex-col w-full bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* 1. Mobile Search Bar - Sirf Mobile par dikhega (Myntra Style) */}
      <div className="px-4 py-3 md:hidden">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for brands and products"
            className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-md py-2.5 px-10 text-xs dark:text-white focus:outline-none shadow-sm"
          />
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
        </div>
      </div>

      {/* 2. Main Hero Content */}
      <div className="relative w-full h-[60vh] md:h-[90vh] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2070" 
            alt="Fashion Hero" 
            className="w-full h-full object-cover object-[75%_center] md:object-center opacity-90 dark:opacity-50"
          />
          {/* Responsive Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-r md:from-white/90 md:to-transparent dark:from-black dark:via-black/20" />
        </div>

        {/* Text Content */}
        <div className="relative h-full max-w-7xl mx-auto px-6 md:px-8 flex flex-col justify-end pb-10 md:justify-center md:pb-0 items-start">
          <div className="max-w-2xl space-y-3 md:space-y-6">
            <span className="inline-block text-[10px] md:text-xs font-bold tracking-[0.2em] text-gray-500 dark:text-gray-400 uppercase">
              Limited Edition
            </span>
            
            <h1 className="text-3xl md:text-7xl font-bold md:font-light tracking-tight text-black dark:text-white leading-tight">
              NEW SEASON <br className="hidden md:block" /> 
              <span className="font-light italic md:font-bold">ESSENTIALS</span>
            </h1>
            
            <p className="hidden md:block text-gray-600 dark:text-gray-300 text-sm max-w-md leading-relaxed">
              Experience the perfect blend of comfort and high-street fashion.
            </p>

            <div className="flex gap-3 pt-2">
              <button className="bg-black dark:bg-white text-white dark:text-black px-5 md:px-8 py-2.5 md:py-4 text-[10px] md:text-xs font-bold tracking-widest flex items-center gap-2 transition-all">
                SHOP NOW <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Promo Strip (Optional - Myntra jaisa look dene ke liye) */}
      <div className="md:hidden bg-pink-50 dark:bg-zinc-900 py-3 px-4 flex justify-between items-center border-b dark:border-zinc-800">
         <p className="text-[10px] font-bold text-pink-600 dark:text-pink-400 tracking-tighter">
            FLAT ₹400 OFF on your first order
         </p>
         <span className="text-[9px] font-bold bg-pink-600 text-white px-2 py-1 rounded">
            AMS400
         </span>
      </div>
    </section>
  );
};

export default Hero;