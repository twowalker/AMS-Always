import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchCategory from './SearchCategory';
import { Search, ShoppingCart, User, Sun, Moon } from 'lucide-react';

const dummyProducts = [
  { id: 1, name: "Premium Leather Watch", category: "premium" },
  { id: 2, name: "Wireless Headphones", category: "electronics" },
  { id: 3, name: "Cotton Summer Dress", category: "women" },
  { id: 4, name: "Nike Sports Shoes", category: "men" },
  { id: 5, name: "Smart LED TV", category: "electronics" },
];

const Navbar = ({ className }) => {
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 0) {
      const filtered = dummyProducts.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <nav className={`w-full h-16 bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex items-center px-4 md:px-8 ${className}`}>
      
      {/* 1. LEFT: Logo */}
      <div className="flex items-center flex-shrink-0">
        <Link to="/" className="text-xl font-black tracking-tighter text-zinc-900 dark:text-white flex items-center gap-1 group">
          <span className="bg-blue-600 text-white px-2 py-0.5 rounded italic group-hover:bg-black transition-colors">AMS</span>
          <span className="group-hover:text-blue-600 transition-colors uppercase">Always</span>
        </Link>
      </div>

      {/* 2. CENTER: Search Bar - Fixed Amazon Look */}
      <div className="hidden md:flex flex-grow justify-center relative mx-8">
        {/* Container for Dropdown + Input */}
        <div className="relative w-full max-w-2xl flex items-center h-10 bg-zinc-100 dark:bg-zinc-900 rounded-full border border-zinc-300 dark:border-zinc-700 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
          
          {/* Dropdown Section - Now inside the main border */}
          <SearchCategory 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
          />

          {/* Input Section */}
          <div className="relative flex-grow h-full">
            <input 
              type="text" 
              value={searchQuery}
              onChange={handleSearch}
              placeholder={`Search in ${selectedCategory}...`} 
              className="w-full h-full bg-transparent border-none py-2 px-5 pl-12 text-sm outline-none text-zinc-800 dark:text-zinc-200"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          </div>
          
          {/* Search Results Dropdown */}
          {searchQuery && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50">
              {searchResults.length > 0 ? (
                searchResults.map(product => (
                  <Link 
                    key={product.id}
                    to={`/category/${product.category}`}
                    onClick={() => setSearchQuery("")}
                    className="flex items-center gap-3 p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 border-b border-zinc-50 dark:border-zinc-800 last:border-none transition-colors"
                  >
                    <Search size={14} className="text-zinc-400" />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">{product.name}</span>
                  </Link>
                ))
              ) : (
                <div className="p-4 text-center text-sm text-zinc-500 italic">No items found...</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 3. RIGHT: Actions */}
      <div className="ml-auto flex items-center gap-2 md:gap-5">
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-400 transition-all">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* User / Login Icon */}
<Link 
  to="/login" 
  className="flex items-center gap-1 text-zinc-900 dark:text-zinc-400 hover:text-blue-600 transition-colors p-2 group"
  title="Login / Signup"
>
  <User size={22} className="group-hover:scale-110 transition-transform" />
  {/* Agar aap text bhi dikhana chahte hain toh niche wali line rakhein, warna hata dein */}
  <span className="hidden lg:block text-xs font-bold">Login</span>
</Link>
        
        <Link to="/checkout" className="relative text-zinc-900 dark:text-zinc-400 hover:text-blue-600 transition-colors p-2">
          <ShoppingCart size={20} />
          <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">0</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;