import React from 'react';
import { Tablet, Laptop, Watch, Headphones, Zap } from 'lucide-react';

const electronicsItems = [
  {
    id: 1,
    name: "Ultra Pro Max Tablet",
    price: "₹54,999",
    category: "Tablets",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600",
    specs: "M2 Chip | 12.9-inch Display",
    icon: <Tablet size={14} />
  },
  {
    id: 2,
    name: "Mechanical Wireless Keyboard",
    price: "₹8,299",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600",
    specs: "RGB Backlit | Blue Switches",
    icon: <Zap size={14} />
  },
  {
    id: 3,
    name: "Active Noise Cancelling Buds",
    price: "₹14,999",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1588423770574-91023ad665e5?auto=format&fit=crop&q=80&w=600",
    specs: "30h Battery | Spatial Audio",
    icon: <Headphones size={14} />
  },
  {
    id: 4,
    name: "Next-Gen Smartwatch",
    price: "₹22,499",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1508685096489-7aac29683955?auto=format&fit=crop&q=80&w=600",
    specs: "Heart Rate | GPS | LTE",
    icon: <Watch size={14} />
  }
];

const ElectronicsSection = () => {
  return (
    <section className="w-full bg-zinc-950 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Tech Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase italic leading-none">
              Cutting Edge <span className="text-blue-500">Tech</span>
            </h2>
            <p className="text-zinc-500 text-xs font-bold tracking-[0.4em] mt-2 uppercase">
              The Future of Electronics is Here
            </p>
          </div>
          <button className="text-blue-500 font-bold text-xs uppercase tracking-widest border-b border-blue-500 pb-1 hover:text-white hover:border-white transition-all">
            View All Gadgets
          </button>
        </div>

        {/* Electronics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {electronicsItems.map((item) => (
            <div key={item.id} className="group relative bg-zinc-900 border border-zinc-800 p-4 hover:border-blue-500/50 transition-all duration-500">
              
              {/* Image with Glow Effect */}
              <div className="relative aspect-square overflow-hidden mb-6 bg-black">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-tighter">
                  {item.icon} {item.category}
                </div>
                <h3 className="text-white font-bold text-sm tracking-tight group-hover:text-blue-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-zinc-500 text-[10px] font-medium leading-relaxed">
                  {item.specs}
                </p>
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-white font-black text-lg">{item.price}</span>
                  <button className="bg-white text-black text-[9px] font-black px-4 py-2 uppercase hover:bg-blue-500 hover:text-white transition-colors">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ElectronicsSection;