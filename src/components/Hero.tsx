import React from 'react';
import { Truck, Shield, Heart, Clock, Sparkles } from 'lucide-react';

// Magical animated sparkles background
const SparkleBg = () => (
  <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
    {[...Array(18)].map((_, i) => (
      <span
        key={i}
        className={`absolute block w-2 h-2 rounded-full bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400 opacity-60 animate-pulse`}
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
        }}
      />
    ))}
  </div>
);

export const Hero: React.FC = () => {
  return (
  <section id="home" className="relative section-bg py-20 md:py-28 overflow-hidden">
      <SparkleBg />
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-100/60 via-orange-100/40 to-yellow-100/20 pointer-events-none z-0" />
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-fade-in-up card-bg p-8 md:p-12 rounded-3xl shadow-2xl">
            <div className="space-y-5">
              <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight animate-gradient-x bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
                Pure Dairy
                <span className="block text-amber-600 animate-fade-in text-4xl md:text-5xl font-bold tracking-tight mt-2">
                  Fresh & Natural
                  <Sparkles className="inline ml-2 w-8 h-8 text-yellow-400 animate-bounce" />
                </span>
              </h2>
              <p className="text-2xl text-gray-700 leading-relaxed max-w-xl animate-fade-in delay-200 font-medium">
                Direct from cow farmers to your door. Premium badham milk, flavored shakes, <br className="hidden md:block" />
                and pure village milk with <strong className="text-amber-700">no mix, no water</strong> — just pure goodness.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 md:gap-8">
              <div className="flex items-center space-x-4 animate-fade-in-up delay-100">
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center shadow-md">
                  <Truck className="w-7 h-7 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Express Delivery</h3>
                  <p className="text-sm text-gray-600">8-15 minutes</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 animate-fade-in-up delay-200">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center shadow-md">
                  <Shield className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">100% Pure</h3>
                  <p className="text-sm text-gray-600">No additives</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 animate-fade-in-up delay-300">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center shadow-md">
                  <Heart className="w-7 h-7 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Farm Fresh</h3>
                  <p className="text-sm text-gray-600">Daily sourced</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 animate-fade-in-up delay-400">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center shadow-md">
                  <Clock className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Always Fresh</h3>
                  <p className="text-sm text-gray-600">Same day</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-10 py-5 rounded-xl font-bold text-xl shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 animate-bounce-in mt-6"
            >
              Shop Now
            </button>
          </div>

          <div className="relative animate-fade-in-up delay-200 flex items-center justify-center card-bg rounded-3xl shadow-2xl border-4 border-white/30 dark:border-slate-800/60">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/416737/pexels-photo-416737.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Fresh Milk"
                className="rounded-3xl shadow-2xl w-full max-w-md h-96 object-cover animate-zoom-in border-8 border-white/80"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-80 h-80 bg-gradient-to-r from-amber-200 to-orange-200 rounded-3xl blur-2xl -z-10 animate-fade-in" />
            <div className="absolute -top-6 -right-6 w-64 h-64 bg-gradient-to-r from-yellow-200 to-amber-200 rounded-full blur-2xl -z-10 animate-fade-in delay-300" />
          </div>
        </div>
      </div>
    </section>
  );
};