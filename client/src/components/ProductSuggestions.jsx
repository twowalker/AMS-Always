import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';

const suggestedProducts = [
  {
    id: 1,
    name: "Classic Oxford Shirt",
    category: "Goes well with: Chinos & Denims",
    price: "₹1,499",
    oldPrice: "₹2,299",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600",
    discount: "35% OFF"
  },
  {
    id: 2,
    name: "Slim Fit Crew T-shirt",
    category: "Goes well with: Shorts & Joggers",
    price: "₹799",
    oldPrice: "₹1,199",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600",
    discount: "30% OFF"
  },
  {
    id: 3,
    name: "Premium Leather Belt",
    category: "The Perfect Accessory",
    price: "₹999",
    oldPrice: "₹1,599",
    image: "https://images.unsplash.com/photo-1624222247344-550fb8ec5522?auto=format&fit=crop&q=80&w=600",
    discount: "40% OFF"
  },
  {
    id: 4,
    name: "White Minimalist Sneakers",
    category: "Complete the Look",
    price: "₹2,499",
    oldPrice: "₹3,999",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600",
    discount: "35% OFF"
  }
];

const ProductSuggestions = () => {
  return (
    <section className="w-full bg-white dark:bg-zinc-950 transition-colors duration-300 py-16 border-t border-gray-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <span className="text-pink-600 dark:text-pink-400 text-xs font-bold tracking-widest uppercase">
              You might also like
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black dark:text-white mt-1">
              COMPLETE THE LOOK
            </h2>
          </div>
          <button className="text-xs font-bold border-b-2 border-black dark:border-white pb-1 hover:text-gray-500 dark:hover:text-gray-400 transition-colors">
            VIEW ALL SUGGESTIONS
          </button>
        </div>

        {/* Products Grid / Horizontal Scroll on Mobile */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-6 no-scrollbar pb-4">
          {suggestedProducts.map((product) => (
            <div key={product.id} className="min-w-[280px] md:min-w-0 group cursor-pointer">
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-zinc-900 mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Discount Tag */}
                <div className="absolute top-3 left-3 bg-white dark:bg-zinc-800 px-2 py-1 shadow-sm">
                  <p className="text-[10px] font-bold text-pink-600">{product.discount}</p>
                </div>

                {/* Quick Add Button */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-black/80 dark:bg-white/90 backdrop-blur-md text-white dark:text-black py-3 text-[10px] font-bold tracking-widest flex items-center justify-center gap-2">
                    <ShoppingBag size={14} /> ADD TO BAG
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                  {product.category}
                </p>
                <h3 className="text-sm font-semibold dark:text-white group-hover:underline">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold dark:text-white">{product.price}</span>
                  <span className="text-xs text-gray-400 line-through">{product.oldPrice}</span>
                </div>
                {/* Rating - Aesthetic touch */}
                <div className="flex items-center gap-1">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} size={10} className="fill-yellow-400 text-yellow-400" />
                   ))}
                   <span className="text-[10px] text-gray-400 ml-1">(42)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSuggestions;