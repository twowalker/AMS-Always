import React from 'react';
import { useParams } from 'react-router-dom';
// Aapke components ka path yahan aayega
import WomensSection from '../components/WomensSection';
import MensSection from '../components/MensSection';
import ElectronicsSection from '../components/ElectronicsSection';
import KidsSection from '../components/KidsSection';
import GrocerySection from '../components/GrocerySection';
import FurnitureSection from '../components/FurnitureSection';
import ToolsSection from '../components/ToolsSection';
import BooksSection from '../components/BooksSection';
import HomeKitchenSection from '../components/HomeKitchenSection';
import AccessoriesSection from '../components/AccessoriesSection';
import PremiumSection from '../components/PremiumSection';

const CategoryPage = () => {
  const { categoryName } = useParams(); // URL se name nikalega: e.g. /category/electronics

  // Logic: Kaunsa component dikhana hai?
  const renderCategory = () => {
    switch(categoryName.toLowerCase()) {
      case 'women': return <WomensSection />;
      case 'men': return <MensSection />;
      case 'electronics': return <ElectronicsSection />;
      case 'kids': return <KidsSection />;
      case 'grocery': return <GrocerySection />;
      case 'furniture': return <FurnitureSection />;
      case 'tools': return <ToolsSection />;
      case 'books': return <BooksSection />;
      case 'homekitchen': return <HomeKitchenSection />;
      case 'accessories': return <AccessoriesSection />;
      case 'premium': return <PremiumSection />;
      default: return <div className="p-20 text-center">Category Not Found</div>;
    }
  };

  return (
    <div className="pt-10">
      {/* Ye page dynamic hai, jo component match karega wahi dikhayega */}
      {renderCategory()}
    </div>
  );
};

export default CategoryPage;