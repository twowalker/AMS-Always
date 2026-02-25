import React, { useState } from 'react';
import { BookOpen, Star, Bookmark, GraduationCap, Ghost, Heart, Rocket, Coffee, ScrollText, Binary } from 'lucide-react';

const categories = [
  { id: 'fiction', name: 'Fiction', icon: <BookOpen size={14} /> },
  { id: 'non-fiction', name: 'Non-Fiction', icon: <ScrollText size={14} /> },
  { id: 'academic', name: 'Academic', icon: <GraduationCap size={14} /> },
  { id: 'sci-fi', name: 'Sci-Fi', icon: <Rocket size={14} /> },
  { id: 'horror', name: 'Horror', icon: <Ghost size={14} /> },
  { id: 'romance', name: 'Romance', icon: <Heart size={14} /> },
  { id: 'self-help', name: 'Self-Help', icon: <Coffee size={14} /> },
  { id: 'tech', name: 'Tech & AI', icon: <Binary size={14} /> },
  { id: 'history', name: 'History', icon: <Bookmark size={14} /> },
  { id: 'biography', name: 'Biography', icon: <Star size={14} /> }
];

const bookList = [
  {
    id: 1,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: "₹399",
    rating: 4.8,
    category: "fiction",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    price: "₹550",
    rating: 4.9,
    category: "self-help",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    price: "₹450",
    rating: 4.7,
    category: "sci-fi",
    image: "https://images.unsplash.com/photo-1532012197367-2d5970d20f1d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    title: "Deep Learning with Python",
    author: "François Chollet",
    price: "₹1,299",
    rating: 4.6,
    category: "tech",
    image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=600"
  }
];

const BooksSection = () => {
  const [activeTab, setActiveTab] = useState('fiction');

  return (
    <section className="w-full bg-[#fdfaf5] dark:bg-zinc-950 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Books Header */}
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 italic">
            The Reader's <span className="text-amber-700">Sanctuary</span>
          </h2>
          <div className="h-0.5 w-20 bg-amber-700 mt-2"></div>
        </div>

        {/* 10 Sub-Categories Scrollbar */}
        <div className="flex overflow-x-auto no-scrollbar gap-3 mb-12 pb-4 border-b border-stone-200 dark:border-zinc-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all
                ${activeTab === cat.id 
                  ? 'bg-amber-700 text-white shadow-lg' 
                  : 'bg-white dark:bg-zinc-900 text-stone-500 hover:bg-stone-100 dark:hover:bg-zinc-800'}`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {bookList.map((book) => (
            <div key={book.id} className="group relative">
              {/* Book Cover Design */}
              <div className="relative aspect-[2/3] overflow-hidden shadow-[10px_10px_20px_-5px_rgba(0,0,0,0.3)] group-hover:shadow-[15px_15px_30px_-5px_rgba(0,0,0,0.4)] transition-all duration-500 rounded-r-md">
                <div className="absolute left-0 w-2 h-full bg-black/20 z-10 shadow-inner" /> {/* Book Spine effect */}
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center gap-4">
                   <button className="bg-white text-black px-6 py-2 text-[10px] font-black uppercase tracking-tighter hover:bg-amber-100">
                    Quick Read
                   </button>
                </div>
              </div>

              {/* Book Details */}
              <div className="mt-6 space-y-1">
                <div className="flex items-center gap-1 text-amber-600">
                  <Star size={12} fill="currentColor" />
                  <span className="text-[10px] font-bold">{book.rating}</span>
                </div>
                <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 leading-tight truncate">
                  {book.title}
                </h3>
                <p className="text-[11px] text-stone-500 dark:text-zinc-500 italic">by {book.author}</p>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">{book.price}</span>
                  <button className="text-stone-400 hover:text-amber-700 transition-colors">
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BooksSection;