import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ShoppingCart, User, Phone, Mail, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onAuthClick: () => void;
  onCartClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAuthClick, onCartClick }) => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <header className="backdrop-blur-xl bg-white/70 bg-gradient-to-r from-amber-50/80 to-orange-50/70 shadow-xl sticky top-0 z-50 border-b border-amber-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar with contact info */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm border-b border-amber-200">
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-amber-600" />
              <span className="text-gray-700">9515855625</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-amber-600" />
              <span className="text-gray-700">lavsdairy@gmail.com</span>
            </div>
          </div>
          <div className="text-amber-700 font-medium">
            🚚 Express Delivery in 8-15 minutes!
          </div>
        </div>

        {/* Main header */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-3xl font-bold text-amber-800">
              Lavs Dairy <span className="text-orange-600">Fresh</span>
            </h1>
            <span className="ml-2 text-sm text-gray-600 hidden sm:block">
              What Our Customers Need
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              Home
            </a>
            <a href="#products" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              Products
            </a>
            <a href="#about" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              About Us
            </a>
            <a href="#reviews" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              Reviews
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full border border-amber-200 bg-white/70 dark:bg-slate-800/70 dark:border-slate-700 shadow hover:scale-110 transition-all duration-200"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-yellow-300">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-slate-800">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
                </svg>
              )}
            </button>
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-700">
                  Hi, {user.name} {isAdmin && '(Admin)'}
                </span>
                <button
                  onClick={logout}
                  className="text-amber-600 hover:text-amber-700 text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:block">Login</span>
              </button>
            )}

            <button
              onClick={onCartClick}
              className="relative flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
              <span className="hidden sm:block">Cart</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-amber-600"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-200">
            <nav className="flex flex-col space-y-3">
              <a href="#home" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
                Home
              </a>
              <a href="#products" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
                Products
              </a>
              <a href="#about" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
                About Us
              </a>
              <a href="#reviews" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
                Reviews
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};