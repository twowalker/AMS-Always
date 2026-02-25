import React from 'react';
import { Link } from 'react-router-dom'; // 1. Router Link import kiya
import { 
  Laptop, ShoppingBag, Shirt, Baby, Smartphone, 
  Apple, Sofa, Wrench, Book, Home, Gem, ArrowRight 
} from 'lucide-react';

const categories = [
  { id: 1, name: "Premium", icon: <Gem size={24} />, color: "bg-amber-100 text-amber-700", border: "border-amber-200", slug: "premium" },
  { id: 2, name: "Electronics", icon: <Laptop size={24} />, color: "bg-blue-100 text-blue-700", border: "border-blue-200", slug: "electronics" },
  { id: 3, name: "Women", icon: <ShoppingBag size={24} />, color: "bg-pink-100 text-pink-700", border: "border-pink-200", slug: "women" },
  { id: 4, name: "Men", icon: <Shirt size={24} />, color: "bg-indigo-100 text-indigo-700", border: "border-indigo-200", slug: "men" },
  { id: 5, name: "Kids", icon: <Baby size={24} />, color: "bg-yellow-100 text-yellow-700", border: "border-yellow-200", slug: "kids" },
  { id: 6, name: "Accessories", icon: <Smartphone size={24} />, color: "bg-purple-100 text-purple-700", border: "border-purple-200", slug: "accessories" },
  { id: 7, name: "Grocery", icon: <Apple size={24} />, color: "bg-green-100 text-green-700", border: "border-green-200", slug: "grocery" },
  { id: 8, name: "Furniture", icon: <Sofa size={24} />, color: "bg-orange-100 text-orange-700", border: "border-orange-200", slug: "furniture" },
  { id: 9, name: "Tools", icon: <Wrench size={24} />, color: "bg-zinc-100 text-zinc-700", border: "border-zinc-200", slug: "tools" },
  { id: 10, name: "Books", icon: <Book size={24} />, color: "bg-red-100 text-red-700", border: "border-red-200", slug: "books" },
  { id: 11, name: "Home & Kitchen", icon: <Home size={24} />, color: "bg-teal-100 text-teal-700", border: "border-teal-200", slug: "homekitchen" },
];

const CategoryGrid = () => {
  return (
    <section className="w-full py-12 bg-gray-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight uppercase">
              Shop By <span className="text-blue-600">Category</span>
            </h2>
            <div className="h-1 w-20 bg-blue-600 mt-2"></div>
          </div>
          <button className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-blue-600 transition-colors uppercase tracking-widest">
            View All <ArrowRight size={16} />
          </button>
        </div>

        {/* Responsive Grid System */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            /* 2. div ko Link se replace kiya aur slug use kiya */
            <Link 
              to={`/category/${cat.slug}`} 
              key={cat.id}
              className={`group relative block overflow-hidden p-6 rounded-3xl border ${cat.border} bg-white dark:bg-zinc-900 hover:shadow-xl transition-all duration-500 cursor-pointer`}
            >
              <div className={`w-12 h-12 ${cat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <h3 className="text-sm font-black text-zinc-800 dark:text-zinc-100 uppercase tracking-tighter">
                {cat.name}
              </h3>
              <p className="text-[10px] text-zinc-400 font-bold mt-1">EXPLORE +</p>
              
              <span className="absolute -bottom-2 -right-2 text-4xl font-black text-zinc-50 dark:text-zinc-800 opacity-50 group-hover:opacity-100 transition-opacity uppercase pointer-events-none">
                {cat.name[0]}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategoryGrid;