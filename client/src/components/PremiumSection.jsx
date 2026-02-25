import React from 'react';
import { Star, ShieldCheck, Heart } from 'lucide-react';

const premiumItems = [
  {
    id: 1,
    name: "Artisanal Handcrafted Leather Bag",
    category: "Accessories",
    price: "₹35,000",
    description: "Full-grain Italian leather, meticulously hand-stitched for timeless elegance.",
    image: "https://images.unsplash.com/photo-1601925377508-3017a038f450?auto=format&fit=crop&q=80&w=600",
    tag: "Exclusive"
  },
  {
    id: 2,
    name: "Limited Edition Smartwatch (Sapphire)",
    category: "Electronics",
    price: "₹89,999",
    description: "Sapphire glass, titanium casing, and advanced health tracking. Only 100 pieces worldwide.",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=600",
    tag: "Limited"
  },
  {
    id: 3,
    name: "Organic Silk Emperor Bedding Set",
    category: "Home & Kitchen",
    price: "₹28,000",
    description: "100% pure Mulberry silk for unparalleled comfort and natural temperature regulation.",
    image: "https://images.unsplash.com/photo-1579656200155-2200882e3c03?auto=format&fit=crop&q=80&w=600",
    tag: "Luxury"
  },
  {
    id: 4,
    name: "Designer Wool-Cashmere Blend Coat",
    category: "Apparel",
    price: "₹55,000",
    description: "Crafted from a luxurious blend of merino wool and cashmere, perfect for discerning tastes.",
    image: "https://images.unsplash.com/photo-1551028045-38553257e108?auto=format&fit=crop&q=80&w=600",
    tag: "Haute Couture"
  },
];

const PremiumSection = () => {
  return (
    <section className="w-full bg-black dark:bg-zinc-950 py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Elite Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 text-zinc-400 mb-4">
            <Star size={20} className="text-yellow-400" fill="currentColor" />
            <span className="text-xs font-bold uppercase tracking-[0.4em]">The Pinnacle of Quality</span>
            <Star size={20} className="text-yellow-400" fill="currentColor" />
          </div>
          <h2 className="text-5xl md:text-7xl font-light tracking-wide text-white uppercase leading-none">
            OUR <span className="font-serif italic font-normal text-yellow-400">PREMIUM</span> COLLECTION
          </h2>
          <p className="text-zinc-500 text-sm mt-4 max-w-2xl">
            Experience unparalleled craftsmanship, exquisite materials, and timeless design.
          </p>
        </div>

        {/* Premium Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {premiumItems.map((item) => (
            <div key={item.id} className="group relative bg-zinc-900 overflow-hidden shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500">
              
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-black">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Tag & Wishlist */}
              <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 text-[9px] font-black uppercase tracking-widest">
                {item.tag}
              </div>
              <button className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full text-zinc-300 hover:text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Heart size={16} />
              </button>

              {/* Details Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 pt-10 flex flex-col justify-end text-white bg-gradient-to-t from-black via-black/80 to-transparent">
                <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">{item.name}</h3>
                <p className="text-zinc-400 text-sm line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-black text-yellow-400">{item.price}</span>
                  <button className="bg-yellow-400 text-black px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-yellow-500 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA Button */}
        <div className="text-center mt-16">
          <button className="px-12 py-4 border-2 border-yellow-400 text-yellow-400 text-xs font-bold uppercase tracking-[0.2em] hover:bg-yellow-400 hover:text-black transition-all duration-300">
            Explore All Exclusives
          </button>
        </div>
      </div>
    </section>
  );
};

export default PremiumSection;