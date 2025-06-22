
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      name: "RUNNING",
      subtitle: "Performance First",
      description: "Built for speed and endurance",
      bgColor: "bg-black",
      textColor: "text-white"
    },
    {
      name: "FOOTBALL",
      subtitle: "Game Changers",
      description: "Dominate every match",
      bgColor: "bg-brand-red",
      textColor: "text-white"
    },
    {
      name: "LIFESTYLE",
      subtitle: "Street Ready",
      description: "Style meets comfort",
      bgColor: "bg-brand-gray",
      textColor: "text-black"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">SHOP BY CATEGORY</h2>
          <p className="text-lg text-gray-600">Find your perfect fit across our performance categories</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className={`${category.bgColor} ${category.textColor} p-8 rounded-lg relative overflow-hidden group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
            >
              <div className="relative z-10 space-y-4">
                <div className="space-y-2">
                  <p className="text-sm opacity-80 uppercase tracking-wide">{category.subtitle}</p>
                  <h3 className="text-3xl font-bold">{category.name}</h3>
                  <p className="opacity-90">{category.description}</p>
                </div>
                
                <button className="flex items-center space-x-2 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span>EXPLORE</span>
                  <ArrowRight size={16} />
                </button>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 transform rotate-12 translate-x-8 -translate-y-8">
                <div className="w-full h-full border-4 border-current rounded-full"></div>
              </div>
              <div className="absolute bottom-0 left-0 w-24 h-24 opacity-5 transform -rotate-12 -translate-x-4 translate-y-4">
                <div className="w-full h-full bg-current rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
