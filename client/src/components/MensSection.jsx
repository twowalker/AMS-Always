import React, { useState, useEffect } from 'react';
import { Shield, Zap, ShoppingCart, ArrowUpRight, TrendingUp } from 'lucide-react';
import { getProducts } from '../services/productServices'; 

const menCategories = [
  { id: 'all', name: 'All Collection', count: 'Latest' },
  { id: 'streetwear', name: 'Streetwear', count: '500+ Items' },
  { id: 'essentials', name: 'Essentials', count: '200+ Items' }
];

const MensSection = () => {
  const [activeCat, setActiveCat] = useState('all');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        
        // ✅ UPDATE: Ab ye T-Shirt, Jeans aur Hoodie teeno ko filter karke dikhayega
        const mensItems = data.filter(p => 
          ['T-Shirt', 'Jeans', 'Hoodie'].includes(p.category)
        );
        
        setProducts(mensItems);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  return (
    <section className="w-full bg-zinc-50 dark:bg-zinc-950 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-500">
              <Shield size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">The Modern Vanguard</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase leading-none">
              HIS <span className="text-blue-600 italic">EDITION</span>
            </h2>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <div key={item.id} className="group relative bg-white dark:bg-zinc-900 p-3 shadow-sm hover:shadow-2xl transition-all duration-500">
                <div className="relative aspect-square overflow-hidden mb-4">
                  <img 
                    src={item.image_url} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    // Fallback agar URL load na ho
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400?text=AMS+Always'; }}
                  />
                  <div className="absolute top-0 right-0 p-2">
                     <div className="bg-blue-600 text-white p-2">
                        <Zap size={14} fill="currentColor" />
                     </div>
                  </div>
                </div>

                <div className="space-y-1 px-1">
                  <div className="flex justify-between items-start">
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">AMS ALWAYS</p>
                      <ArrowUpRight size={14} className="text-zinc-300 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">{item.name}</h3>
                  <div className="flex items-center justify-between pt-3">
                    <span className="text-lg font-black text-zinc-900 dark:text-white italic">
                      ₹{parseFloat(item.price).toLocaleString('en-IN')}
                    </span>
                    <button className="bg-zinc-900 dark:bg-zinc-800 text-white p-2 hover:bg-blue-600 transition-colors">
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MensSection;