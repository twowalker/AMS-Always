import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';

// Layout Components
import Navbar from './components/Navbar';
import CategoryBar from './components/CategoryBar';
import Footer from './components/Footer';

// Page Sections
import Hero from './components/Hero';
import PremiumSection from './components/PremiumSection';
import CategoryGrid from './components/CategoryGrid';
import BestSellers from './components/BestSellers';
import RecentSearches from './components/RecentSearches';
import ProductSuggestions from './components/ProductSuggestions';

// Pages
import CategoryPage from './pages/CategoryPage';
import LoginPage from './pages/LoginPage'; // <--- Ye Import zaroori hai!
import MensSection from './components/MensSection';
import WomensSection from './components/WomensSection';
import KidsSection from './components/KidsSection';

function App() {
  return (
    <Router>
      {/* 1. overflow-x-hidden ko main div se hataya taaki sticky/fixed issues na ho */}
      <div className="min-h-screen bg-white dark:bg-zinc-950 flex flex-col relative">
        
        {/* 2. Header ko fixed rakha with specific height */}
        <header className="fixed top-0 left-0 w-full z-[100] bg-white dark:bg-zinc-950 shadow-md">
          <Navbar className="custom-nav" />
          <CategoryBar />
        </header>

        {/* 3. Spacer Div: Ye sabse important hai! 
            Ye utni hi height lega jitna aapka navbar + categorybar hai.
            Isse aapka Hero section kabhi navbar ke piche nahi chhupayega.
        */}
        <div className="h-[120px] md:h-[140px] w-full" aria-hidden="true"></div>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <WomensSection />
                <MensSection />
                <KidsSection />
                {/* ... baki components */}
              </>
            } />
            
            {/* Payment Integration related route */}
            <Route path="/checkout" element={
              <div className="p-20 text-center dark:text-white">
                Checkout Page
              </div>
            } />
            
            <Route path="*" element={<div className="p-20 text-center dark:text-white font-bold">404 - Page Not Found</div>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;