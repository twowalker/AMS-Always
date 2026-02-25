import React from 'react';
import { ShoppingBag, Sun, Watch, Disc, Sparkles } from 'lucide-react';

const accessories = [
  {
    id: 1,
    name: "Full-Grain Leather Tote",
    category: "Bags",
    price: "₹4,499",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
    icon: <ShoppingBag size={14} />
  },
  {
    id: 2,
    name: "Aviator Gold-Frame Sunglasses",
    category: "Eyewear",
    price: "₹2,199",
    image: "https://images.unsplash.com/photo-1511499767390-91f19703000e?auto=format&fit=crop&q=80&w=600",
    icon: <Sun size={14} />
  },
  {
    id: 3,
    name: "Classic Silver Mesh Watch",
    category: "Watches",
    price: "₹6,999",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600",
    icon: <Watch size={14} />
  },
  {
    id: 4,
    name: "Handcrafted Leather Belt",
    category: "Belts",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1624222247344-550fb8ecf7c4?auto=format&fit=crop&q=80&w=600",
    icon: <Disc size={14} />
  }
];

const AccessoriesSection = () => {
  return (
    <section className="w-full bg-white dark:bg-zinc-950 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Boutique Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500 mb-2">
            <Sparkles size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.5em]">The Finishing Touch</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light tracking-widest text-black dark:text-white uppercase">
            Accessories <span className="font-black italic">Studio</span>
          </h2>
          <div className="w-24 h-1 bg-amber-500 mt-4"></div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {accessories.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              {/* Product Frame */}
              <div className="relative overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-transparent group-hover:border-amber-500/30 transition-all duration-500">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Floating Category Label */}
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur-md px-3 py-1.5 flex items-center gap-2">
                  <span className="text-amber-600 dark:text-amber-500">{item.icon}</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest dark:text-white">{item.category}</span>
                </div>
              </div>

              {/* Minimalist Details */}
              <div className="mt-6 text-center">
                <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-tighter mb-1 group-hover:text-amber-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm font-black text-black dark:text-white">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccessoriesSection;