import React from 'react';
import { Sofa, Bed, Table, Lamp, Box } from 'lucide-react';

const furnitureItems = [
  {
    id: 1,
    name: "Nordic Velvet 3-Seater Sofa",
    price: "₹42,999",
    category: "Living Room",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600",
    icon: <Sofa size={14} />
  },
  {
    id: 2,
    name: "Solid Oak Dining Table",
    price: "₹28,500",
    category: "Dining",
    image: "https://images.unsplash.com/photo-1577146333195-6c079e6580e5?auto=format&fit=crop&q=80&w=600",
    icon: <Table size={14} />
  },
  {
    id: 3,
    name: "Minimalist Queen Size Bed",
    price: "₹35,000",
    category: "Bedroom",
    image: "https://images.unsplash.com/photo-1505693314120-0d4438678210?auto=format&fit=crop&q=80&w=600",
    icon: <Bed size={14} />
  },
  {
    id: 4,
    name: "Architectural Floor Lamp",
    price: "₹4,200",
    category: "Decor",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600",
    icon: <Lamp size={14} />
  }
];

const FurnitureSection = () => {
  return (
    <section className="w-full bg-stone-100 dark:bg-zinc-900/50 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Minimalist Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-extralight tracking-[0.2em] text-stone-800 dark:text-stone-200 uppercase">
            Modern <span className="font-serif italic font-normal text-stone-500">Living</span>
          </h2>
          <div className="flex items-center justify-center gap-6 overflow-x-auto no-scrollbar py-2">
            {['Sofas', 'Beds', 'Dining', 'Storage', 'Lighting'].map((item) => (
              <button key={item} className="whitespace-nowrap text-[10px] font-bold tracking-widest uppercase text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Furniture Layout - Mixed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {furnitureItems.map((item, index) => (
            <div 
              key={item.id} 
              className={`relative group bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 
                ${index === 0 ? 'md:col-span-7 h-[500px]' : index === 1 ? 'md:col-span-5 h-[500px]' : 'md:col-span-6 h-[400px]'}`}
            >
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 text-stone-300 text-[10px] font-bold uppercase tracking-widest mb-2">
                  {item.icon} {item.category}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{item.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-light text-stone-200">{item.price}</span>
                  <button className="bg-white text-stone-900 px-6 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-stone-200 transition-colors">
                    Explore
                  </button>
                </div>
              </div>

              {/* Static Price Tag (Visible without hover) */}
              <div className="absolute top-4 right-4 bg-white/80 dark:bg-black/80 backdrop-blur-sm px-3 py-1 text-[10px] font-black group-hover:opacity-0 transition-opacity">
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FurnitureSection;