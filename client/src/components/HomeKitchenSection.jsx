import React, { useState } from 'react';
// Check kijiye ki 'lucide-react' installed hai. 
// Agar nahi toh: npm install lucide-react
import { Home, Utensils, Coffee, LayoutGrid, Sofa, Sparkles, Wind, Trash2, Droplets, Lightbulb } from 'lucide-react';

const homeCategories = [
  { id: 'cookware', name: 'Cookware', icon: <Utensils size={16} />, items: '200+ Items' },
  { id: 'appliances', name: 'Kitchen Apps', icon: <Wind size={16} />, items: '85+ Items' },
  { id: 'decor', name: 'Home Decor', icon: <Sparkles size={16} />, items: '400+ Items' },
  { id: 'furnishing', name: 'Bed & Bath', icon: <LayoutGrid size={16} />, items: '300+ Items' },
  { id: 'dining', name: 'Fine Dining', icon: <Coffee size={16} />, items: '150+ Items' },
  { id: 'lighting', name: 'Lighting', icon: <Lightbulb size={16} />, items: '120+ Items' },
  { id: 'storage', name: 'Organizers', icon: <Trash2 size={16} />, items: '250+ Items' },
  { id: 'cleaning', name: 'Cleaning', icon: <Droplets size={16} />, items: '90+ Items' },
  { id: 'garden', name: 'Indoor Plants', icon: <Home size={16} />, items: '60+ Items' },
  { id: 'furniture', name: 'Small Furniture', icon: <Sofa size={16} />, items: '110+ Items' }
];

const homeProducts = [
  { id: 1, name: "Premium Non-Stick Set", price: "₹4,599", category: "Cookware", image: "https://images.unsplash.com/photo-1584990344468-ca4cc7c68361?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Bohemian Ceramic Vase", price: "₹1,200", category: "Decor", image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=600" },
  { id: 3, name: "Smart Air Fryer (5L)", price: "₹7,800", category: "Appliances", image: "https://images.unsplash.com/photo-1626078436897-4f676236b69b?auto=format&fit=crop&q=80&w=600" },
  { id: 4, name: "Egyptian Cotton Bedding", price: "₹3,200", category: "Furnishing", image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600" },
];

const HomeKitchenSection = () => {
  const [activeTab, setActiveTab] = useState('cookware');

  return (
    <section className="w-full bg-[#faf9f6] dark:bg-zinc-950 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-orange-700 font-bold text-[10px] uppercase tracking-[0.5em] mb-4">Elevate Your Living</span>
          <h2 className="text-4xl md:text-6xl font-serif text-stone-800 dark:text-stone-200">
            Home & <span className="italic text-orange-800 font-normal">Kitchen</span>
          </h2>
        </div>

        {/* Categories Scroll */}
        <div className="flex overflow-x-auto no-scrollbar gap-6 mb-16 pb-4">
          {homeCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className="flex flex-col items-center gap-3 min-w-[100px] group"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm
                ${activeTab === cat.id ? 'bg-orange-800 text-white' : 'bg-white dark:bg-zinc-900 text-stone-500'}`}
              >
                {cat.icon}
              </div>
              <p className={`text-[10px] font-black uppercase tracking-widest ${activeTab === cat.id ? 'text-orange-800' : 'text-stone-400'}`}>
                {cat.name}
              </p>
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {homeProducts.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50px] rounded-b-xl bg-stone-100 mb-4 transition-all duration-500 hover:shadow-xl">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="text-center">
                <h3 className="text-sm font-serif font-bold text-stone-800 dark:text-stone-200">{item.name}</h3>
                <p className="text-lg font-light text-orange-900 dark:text-orange-400">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeKitchenSection;