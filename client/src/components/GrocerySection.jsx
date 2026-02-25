import React, { useState } from 'react';
import { Leaf, Plus, Minus, ShoppingBasket } from 'lucide-react';

const groceryItems = [
  { id: 1, name: "Organic Alphonso Mangoes", price: "₹450", unit: "1kg", category: "Fruits", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Fresh Broccoli", price: "₹120", unit: "500g", category: "Vegetables", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=600" },
  { id: 3, name: "Premium Basmati Rice", price: "₹180", unit: "1kg", category: "Staples", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600" },
  { id: 4, name: "Farm Fresh Milk", price: "₹65", unit: "1L", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9107da5a1bb?auto=format&fit=crop&q=80&w=600" },
];

const GrocerySection = () => {
  return (
    <section className="w-full bg-emerald-50/50 dark:bg-emerald-950/10 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-bold mb-1">
              <Leaf size={18} />
              <span className="text-xs uppercase tracking-widest">Fresh From Farm</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter">
              Daily <span className="text-emerald-600">Grocery</span> Essentials
            </h2>
          </div>
          <div className="flex gap-2">
            {['All', 'Fruits', 'Vegetables', 'Dairy'].map(cat => (
              <button key={cat} className="px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 text-[10px] font-bold uppercase hover:bg-emerald-600 hover:text-white transition-all dark:text-zinc-400">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grocery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {groceryItems.map((item) => (
            <div key={item.id} className="bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-zinc-800 rounded-2xl p-4 hover:shadow-xl hover:shadow-emerald-500/10 transition-all group">
              
              {/* Image with Badge */}
              <div className="relative aspect-square mb-4 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-2 left-2 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-2 py-1 text-[8px] font-black rounded-md dark:text-white uppercase tracking-tighter">
                  {item.category}
                </span>
              </div>

              {/* Product Info */}
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 line-clamp-1 italic">{item.name}</h3>
                <p className="text-xs text-zinc-500">{item.unit} Price</p>
                <div className="flex items-center justify-between pt-3">
                  <span className="text-lg font-black text-zinc-900 dark:text-white">{item.price}</span>
                  
                  {/* Modern Add Button */}
                  <button className="flex items-center gap-1 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-emerald-700 transition-colors">
                    <Plus size={14} /> ADD
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Banner Card */}
        <div className="mt-12 w-full bg-emerald-600 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative z-10 text-center md:text-left">
            <h3 className="text-white text-3xl font-black uppercase italic tracking-tighter mb-2">Weekend Flash Sale!</h3>
            <p className="text-emerald-100 text-sm font-medium">Get up to 40% off on all organic vegetables and dairy products.</p>
          </div>
          <button className="relative z-10 bg-white text-emerald-600 px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg">
            Grab Offer Now
          </button>
          {/* Decorative Basket Icon */}
          <ShoppingBasket className="absolute -right-10 -bottom-10 text-emerald-500/30" size={250} />
        </div>

      </div>
    </section>
  );
};

export default GrocerySection;