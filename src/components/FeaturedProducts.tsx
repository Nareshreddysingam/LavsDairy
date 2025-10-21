

import React, { useState, useEffect } from 'react';
import { getProducts } from '../utils/productStorage';


export const FeaturedProducts: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [featured, setFeatured] = useState(() => getProducts().slice(0, 5));

  // Live update on localStorage changes
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'lavs_products') {
        setFeatured(getProducts().slice(0, 5));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Also update when this tab changes products
  useEffect(() => {
    const interval = setInterval(() => {
      setFeatured(getProducts().slice(0, 5));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (current >= featured.length) setCurrent(0);
  }, [featured.length, current]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featured.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [featured.length]);

  return (
    <section className="py-16 section-bg" id="featured">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center mb-10 text-amber-700 drop-shadow-lg tracking-tight">Featured Products</h2>
        <div className="relative flex items-center justify-center min-h-[420px]">
          {featured.map((product, idx) => {
            // 3D card effect
            const isActive = idx === current;
            const offset = idx - current;
            const zIndex = 10 - Math.abs(offset);
            const scale = isActive ? 1 : 0.92;
            const rotate = offset * 8;
            const translateX = offset * 40;
            return (
              <div
                key={product.id}
                className={`absolute left-1/2 top-0 w-full max-w-md transition-all duration-700 ease-in-out ${isActive ? 'opacity-100 z-20' : 'opacity-60 z-10 pointer-events-none'} `}
                style={{
                  transform: `translateX(-50%) translateX(${translateX}px) scale(${scale}) rotateY(${rotate}deg)`,
                  zIndex,
                  filter: isActive ? 'drop-shadow(0 8px 32px rgba(255, 191, 71, 0.18))' : 'blur(1px)',
                }}
              >
                <div className="card-bg rounded-2xl shadow-2xl p-10 flex flex-col items-center border border-amber-100 animate-fade-in-up">
                  <img src={product.image} alt={product.name} className="w-44 h-44 object-cover rounded-xl mb-5 shadow-lg border-4 border-amber-100" />
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 text-center">{product.name}</h3>
                  <p className="text-gray-600 mb-2 text-center">{product.description}</p>
                  <span className="text-amber-700 font-bold text-xl mb-2 block">₹{product.price}</span>
                  <button className="mt-2 px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-bold shadow hover:scale-105 transition-transform text-lg">Add to Cart</button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center mt-8 space-x-3">
          {featured.map((_, idx) => (
            <button
              key={idx}
              className={`w-4 h-4 rounded-full border-2 border-amber-400 transition-all duration-200 ${idx === current ? 'bg-amber-600 scale-125 shadow-lg' : 'bg-amber-200 hover:bg-amber-400'}`}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
