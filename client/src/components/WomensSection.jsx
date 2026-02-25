import React, { useState } from 'react';
import { Sparkles, ShoppingBag, Heart, ChevronRight } from 'lucide-react';

const womenCategories = [
  { id: 'ethnic', name: 'Ethnic Wear', count: '450+ Items' },
  { id: 'western', name: 'Western Wear', count: '800+ Items' },
  { id: 'cosmetics', name: 'Cosmetics', count: '1.2k Items' },
  { id: 'skincare', name: 'Skincare', count: '600+ Items' },
  { id: 'jewelry', name: 'Fine Jewelry', count: '300+ Items' },
  { id: 'footwear', name: 'Heels & Flats', count: '250+ Items' },
  { id: 'handbags', name: 'Luxury Bags', count: '180+ Items' },
  { id: 'activewear', name: 'Gym & Yoga', count: '200+ Items' },
  { id: 'lingerie', name: 'Sleepwear', count: '150+ Items' },
  { id: 'watches', name: 'Watches', count: '90+ Items' },
  { id: 'accessories', name: 'Hair & Belts', count: '400+ Items' }
];

const products = [
  { id: 1, name: "Embroidered Silk Saree", price: "₹8,999", tag: "Best Seller", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Matte Crimson Lipstick", price: "₹1,250", tag: "New Arrival", image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=600" },
  { id: 3, name: "Diamond Stud Earrings", price: "₹45,000", tag: "Luxury", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600" },
  { id: 4, name: "Classic Leather Tote", price: "₹5,400", tag: "Trending", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600" },
];

const WomensSection = () => {
  const [activeCat, setActiveCat] = useState('ethnic');

  return (
    <section className="w-full bg-white dark:bg-zinc-950 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header - Elegant Style */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-pink-600 dark:text-pink-400">
              <Sparkles size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">The Empress Collection</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-zinc-900 dark:text-white">
              Her <span className="font-serif italic font-normal">World</span>
            </h2>
          </div>
          
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b-2 border-pink-500 pb-1 hover:text-pink-500 transition-all">
            Explore All Categories <ChevronRight size={16} />
          </button>
        </div>

        {/* 11 Specialized Categories Horizontal Scroll */}
        <div className="flex overflow-x-auto no-scrollbar gap-4 mb-16 pb-4">
          {womenCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 group text-left p-4 w-44 border transition-all duration-300 ${
                activeCat === cat.id 
                ? 'border-pink-500 bg-pink-50/50 dark:bg-pink-900/10' 
                : 'border-zinc-100 dark:border-zinc-800 hover:border-pink-200'
              }`}
            >
              <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${activeCat === cat.id ? 'text-pink-600' : 'text-zinc-400'}`}>
                {cat.name}
              </p>
              <p className="text-[9px] text-zinc-500 font-medium italic">{cat.count}</p>
            </button>
          ))}
        </div>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-zinc-100 dark:bg-zinc-900">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 h-10 w-10 bg-white/90 dark:bg-black/80 rounded-full flex items-center justify-center text-zinc-400 hover:text-pink-500 transition-colors shadow-lg">
                  <Heart size={18} />
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                  <button className="w-full bg-white text-black py-2 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-pink-600 hover:text-white transition-colors">
                    <ShoppingBag size={14} /> Add to Closet
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold text-pink-600 uppercase tracking-tighter">{item.tag}</p>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{item.name}</h3>
                <p className="text-base font-black text-zinc-900 dark:text-white">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WomensSection;