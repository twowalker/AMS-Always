import React from 'react';
import { Drill, Wrench, Construction, Hammer, HardHat, Ruler } from 'lucide-react';

const professionalTools = [
  {
    id: 1,
    name: "Cordless Brushless Impact Drill",
    brand: "DEWALT-X",
    price: "₹8,499",
    category: "Power Tools",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600",
    icon: <Drill size={14} />
  },
  {
    id: 2,
    name: "Precision Engineering Caliper Set",
    brand: "METRIC-PRO",
    price: "₹3,200",
    category: "Measuring",
    image: "https://images.unsplash.com/photo-1530311708024-58d74c4f3bd5?auto=format&fit=crop&q=80&w=600",
    icon: <Ruler size={14} />
  },
  {
    id: 3,
    name: "Heavy-Duty Mechanic's Wrench Set",
    brand: "IRON-GRIP",
    price: "₹5,199",
    category: "Hand Tools",
    image: "https://images.unsplash.com/photo-1620910266353-8d0f199b5030?auto=format&fit=crop&q=80&w=600",
    icon: <Wrench size={14} />
  },
  {
    id: 4,
    name: "Industrial Safety Kit (Level 5)",
    brand: "SAFE-GUARD",
    price: "₹4,899",
    category: "Safety",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600",
    icon: <HardHat size={14} />
  }
];

const ToolsSection = () => {
  return (
    <section className="w-full bg-zinc-100 dark:bg-zinc-950 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Industrial Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-yellow-500 p-3">
            <Construction className="text-black" size={32} />
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase leading-none">
              PRO-WORK <span className="text-yellow-500 italic">TOOLS</span>
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="h-1 w-12 bg-yellow-500"></div>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Built for Professionals</p>
            </div>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-zinc-200 dark:border-zinc-800">
          {professionalTools.map((item) => (
            <div key={item.id} className="group bg-white dark:bg-zinc-900 border-r border-b border-zinc-200 dark:border-zinc-800 p-6 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all duration-300">
              
              {/* Category & Icon */}
              <div className="flex justify-between items-start mb-6">
                <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-[9px] font-black px-2 py-1 uppercase tracking-widest border-l-2 border-yellow-500">
                  {item.category}
                </span>
                <div className="text-zinc-400 group-hover:text-yellow-500 transition-colors">
                  {item.icon}
                </div>
              </div>

              {/* Product Image */}
              <div className="aspect-square mb-6 overflow-hidden bg-white dark:bg-zinc-800">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-90 group-hover:scale-100"
                />
              </div>

              {/* Details */}
              <div className="space-y-1">
                <p className="text-yellow-600 dark:text-yellow-500 text-[10px] font-black">{item.brand}</p>
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 uppercase tracking-tight leading-tight min-h-[40px]">
                  {item.name}
                </h3>
                <div className="pt-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800">
                  <span className="text-xl font-black text-zinc-900 dark:text-white tracking-tighter">{item.price}</span>
                  <button className="bg-zinc-900 dark:bg-yellow-500 text-white dark:text-black p-2 hover:scale-110 transition-transform">
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Support Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-zinc-200 dark:bg-zinc-900 p-4 flex items-center gap-4">
            <div className="h-10 w-10 bg-yellow-500 flex items-center justify-center text-black font-black italic">!</div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">Bulk Engineer Discounts</p>
          </div>
          <div className="bg-zinc-200 dark:bg-zinc-900 p-4 flex items-center gap-4">
            <div className="h-10 w-10 bg-yellow-500 flex items-center justify-center text-black font-black italic">✓</div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">Certified Warranty</p>
          </div>
          <div className="bg-zinc-200 dark:bg-zinc-900 p-4 flex items-center gap-4">
            <div className="h-10 w-10 bg-yellow-500 flex items-center justify-center text-black font-black italic">⚡</div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">Pro-Express Delivery</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Plus = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default ToolsSection;