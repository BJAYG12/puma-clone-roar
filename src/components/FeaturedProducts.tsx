
import React from 'react';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "RS-X Reinvention",
      category: "Running",
      price: 110,
      originalPrice: 140,
      rating: 4.5,
      reviews: 128,
      isNew: true,
      isSale: true
    },
    {
      id: 2,
      name: "Future Z 1.2 FG/AG",
      category: "Football",
      price: 220,
      rating: 4.8,
      reviews: 89,
      isNew: true
    },
    {
      id: 3,
      name: "Suede Classic XXI",
      category: "Lifestyle",
      price: 75,
      rating: 4.6,
      reviews: 256
    },
    {
      id: 4,
      name: "BMW M Motorsport",
      category: "Motorsport",
      price: 95,
      originalPrice: 120,
      rating: 4.4,
      reviews: 67,
      isSale: true
    },
    {
      id: 5,
      name: "Cali Sport Mix",
      category: "Women",
      price: 85,
      rating: 4.7,
      reviews: 194
    },
    {
      id: 6,
      name: "Velocity Nitro 2",
      category: "Running",
      price: 130,
      rating: 4.9,
      reviews: 312,
      isNew: true
    },
    {
      id: 7,
      name: "King Pro FG",
      category: "Football",
      price: 180,
      rating: 4.6,
      reviews: 145
    },
    {
      id: 8,
      name: "Thunder Spectra",
      category: "Lifestyle",
      price: 100,
      originalPrice: 130,
      rating: 4.3,
      reviews: 78,
      isSale: true
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">FEATURED PRODUCTS</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our latest collection of performance and lifestyle footwear designed for champions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-black text-white hover:bg-gray-800 px-8 py-3 font-semibold transition-all duration-300 transform hover:scale-105">
            VIEW ALL PRODUCTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
