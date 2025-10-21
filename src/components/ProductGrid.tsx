
import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { getProducts } from '../utils/productStorage';


export const ProductGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [products, setProducts] = useState(getProducts());

  useEffect(() => {
    // Listen for localStorage changes (cross-tab sync)
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'lavs_products') {
        setProducts(getProducts());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Also update when this tab changes products
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(getProducts());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'pure-milk', label: 'Pure Milk' },
    { value: 'badham-milk', label: 'Badham Milk' },
    { value: 'flavored-shake', label: 'Flavored Shakes' },
    { value: 'dry-fruits-shake', label: 'Dry Fruits Shakes' }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <section id="products" className="py-16 section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 card-bg p-8 rounded-2xl shadow-xl">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Premium <span className="text-accent">Dairy Products</span>
          </h2>
          <p className="text-xl text-secondary max-w-3xl mx-auto leading-relaxed">
            Discover our range of pure milk, badham specialties, and nutritious shakes -
            all made with the finest ingredients and delivered fresh to your doorstep.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.value
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 border border-gray-200'
                }`}
              >
                <Filter className="w-4 h-4 inline-block mr-2" />
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product, idx) => (
            <div
              key={product.id}
              className="transition-transform duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};