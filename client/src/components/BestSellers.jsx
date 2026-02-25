import React from 'react';
import { Heart, Star } from 'lucide-react';

const bestProducts = [
  {
    id: 1,
    name: "Premium Linen Blend Shirt",
    price: "₹1,899",
    tag: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c717658?auto=format&fit=crop&q=80&w=600",
    rating: 4.9
  },
  {
    id: 2,
    name: "High-Rise Wide Leg Jeans",
    price: "₹2,499",
    tag: "TRENDING",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600",
    rating: 4.8
  },
  {
    id: 3,
    name: "Classic Leather Loafers",
    price: "₹3,299",
    tag: "MOST LOVED",
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600",
    rating: 5.0
  },
  {
    id: 4,
    name: "Minimalist Trench Coat",
    price: "₹4,999",
    tag: "LIMITED EDITION",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600",
    rating: 4.7
  }
];

const BestSellers = () => {
  return (
    <section className="w-full bg-white dark:bg-zinc-950 transition-colors duration-300 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-black dark:text-white uppercase">
            Best Sellers
          </h2>
          <p className="text-gray-500 dark:text-zinc-400 text-sm mt-2 tracking-widest font-medium">
            TOP PICKS FROM OUR LATEST COLLECTION
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {bestProducts.map((product) => (
            <div key={product.id} className="group flex flex-col">
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-zinc-900 mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-black dark:bg-white text-white dark:text-black text-[9px] font-bold px-2 py-1 tracking-widest uppercase">
                    {product.tag}
                  </span>
                </div>

                {/* Wishlist Icon */}
                <button className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-red-500">
                  <Heart size={16} />
                </button>

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-black dark:bg-white text-white dark:text-black py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors">
                    Add to Bag
                  </button>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-xs md:text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-tight line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                    <Star size={12} className="fill-black dark:fill-white text-black dark:text-white" />
                    <span className="text-[10px] font-bold dark:text-white">{product.rating}</span>
                  </div>
                </div>
                <p className="text-sm font-black text-black dark:text-white mt-1">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="mt-12 text-center">
          <button className="px-10 py-4 border-2 border-black dark:border-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
            Explore All Best Sellers
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;