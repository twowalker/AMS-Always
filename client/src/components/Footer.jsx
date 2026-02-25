import React from 'react';
import { Link } from 'react-router-dom'; // Link import kiya
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-50 dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        
        {/* Top Section: Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12 border-b border-gray-200 dark:border-zinc-800">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold dark:text-white uppercase tracking-tight">JOIN THE AMS SQUAD</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Get early access to sales and premium drops.</p>
          </div>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"
            />
            <button className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white transition-all">
              Join
            </button>
          </form>
        </div>

        {/* Middle Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link to="/" className="text-xl font-black tracking-tighter dark:text-white">AMS ALWAYS.</Link>
            <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
              Elevating your everyday style with premium quality and sustainable fashion.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18} className="text-gray-400 hover:text-pink-600 transition-colors cursor-pointer" /></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook size={18} className="text-gray-400 hover:text-blue-600 transition-colors cursor-pointer" /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer"><Twitter size={18} className="text-gray-400 hover:text-sky-500 transition-colors cursor-pointer" /></a>
            </div>
          </div>

          {/* Smart Shop Links */}
          <div>
            <h4 className="font-bold text-sm mb-4 dark:text-white">SHOP</h4>
            <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
              <li><Link to="/category/men" className="hover:text-blue-600 transition-colors">Men's Wear</Link></li>
              <li><Link to="/category/women" className="hover:text-blue-600 transition-colors">Women's Wear</Link></li>
              <li><Link to="/category/accessories" className="hover:text-blue-600 transition-colors">Accessories</Link></li>
              <li><Link to="/category/premium" className="hover:text-blue-600 transition-colors">Premium Collection</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold text-sm mb-4 dark:text-white">SUPPORT</h4>
            <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
              <li><Link to="/tracking" className="hover:text-blue-600 transition-colors">Order Tracking</Link></li>
              <li><Link to="/returns" className="hover:text-blue-600 transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/shipping" className="hover:text-blue-600 transition-colors">Shipping Policy</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm mb-4 dark:text-white">CONTACT</h4>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <MapPin size={14} /> <span>123 Fashion St, Mumbai, India</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Phone size={14} /> <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Mail size={14} /> <span>hello@amsalways.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Payments */}
        <div className="pt-8 border-t border-gray-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">
            © {currentYear} AMS ALWAYS INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-4 grayscale opacity-60 dark:invert transition-all hover:grayscale-0">
             {/* Payment Logos */}
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" alt="UPI" className="h-3" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;