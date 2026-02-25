import React, { useState } from 'react';
import { Baby, ToyBrick, BookOpen, PenTool } from 'lucide-react';

const kidsData = [
  { id: 1, type: 'Clothes', name: "Cotton Dungaree Set", price: "₹1,299", image: "https://images.unsplash.com/photo-1519704943920-18447d7049d0?auto=format&fit=crop&q=80&w=600" },
  { id: 2, type: 'Toys', name: "Wooden Educational Blocks", price: "₹899", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600" },
  { id: 3, type: 'Stationery', name: "Space Theme Notebook", price: "₹249", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=600" },
  { id: 4, type: 'Clothes', name: "Floral Summer Dress", price: "₹1,499", image: "https://images.unsplash.com/photo-1621454523226-c5f7e9e59591?auto=format&fit=crop&q=80&w=600" },
  { id: 5, type: 'Toys', name: "Soft Plush Bear", price: "₹799", image: "https://images.unsplash.com/photo-1559447271-62e912705f83?auto=format&fit=crop&q=80&w=600" },
  { id: 6, type: 'Stationery', name: "Pastel Color Pencil Set", price: "₹450", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600" },
];

const KidsSection = () => {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' 
    ? kidsData 
    : kidsData.filter(item => item.type === filter);

  const tabs = [
    { name: 'All', icon: null },
    { name: 'Clothes', icon: <Baby size={14} /> },
    { name: 'Toys', icon: <ToyBrick size={14} /> },
    { name: 'Stationery', icon: <BookOpen size={14} /> },
  ];

  return (
    <section className="w-full bg-zinc-50 dark:bg-zinc-900/30 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tighter text-black dark:text-white uppercase italic">
              Kids Universe
            </h2>
            <p className="text-gray-500 text-xs tracking-[0.2em] mt-1 uppercase">Everything for your little ones</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex bg-white dark:bg-zinc-800 p-1 rounded-full shadow-sm overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setFilter(tab.name)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  filter === tab.name 
                    ? 'bg-black text-white dark:bg-white dark:text-black' 
                    : 'text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {tab.icon} {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white dark:bg-zinc-900 overflow-hidden border border-gray-100 dark:border-zinc-800 hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-yellow-400 text-black text-[8px] font-black px-2 py-1 uppercase rounded-sm">
                    {item.type}
                  </span>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold dark:text-white uppercase tracking-tight">{item.name}</h3>
                  <p className="text-sm font-black mt-1 dark:text-white">{item.price}</p>
                </div>
                <button className="h-8 w-8 rounded-full border border-black dark:border-white flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KidsSection;