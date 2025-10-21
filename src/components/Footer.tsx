import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Lavs Dairy Fresh</h3>
            <p className="text-amber-100 leading-relaxed">
              Pure dairy products delivered fresh from farm to your doorstep. 
              What our customers need, we deliver with love.
            </p>
            <div className="text-amber-200">
              <p className="font-semibold">Lavs Dairy Pvt Ltd</p>
              <p>Owner: Naresh Singam</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-400" />
                <span className="text-amber-100">9515855625</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-400" />
                <span className="text-amber-100">lavsdairy@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-1" />
                <span className="text-amber-100">Visit Lavs Dairy.in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <a href="#home" className="block text-amber-100 hover:text-white transition-colors">
                Home
              </a>
              <a href="#products" className="block text-amber-100 hover:text-white transition-colors">
                Products
              </a>
              <a href="#about" className="block text-amber-100 hover:text-white transition-colors">
                About Us
              </a>
              <a href="#reviews" className="block text-amber-100 hover:text-white transition-colors">
                Reviews
              </a>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Delivery Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-amber-400" />
                <span className="text-amber-100">Express: 8-15 minutes</span>
              </div>
              <div className="bg-amber-800 rounded-lg p-3">
                <p className="text-sm text-amber-100 leading-relaxed">
                  Fresh delivery, cold chain maintained, 100% pure products with no water or additives.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-amber-200 text-center md:text-left">
              © 2024 Lavs Dairy Pvt Ltd. All rights reserved. Pure dairy, pure trust.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-amber-200 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-amber-200 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-amber-200 hover:text-white transition-colors text-sm">
                Return Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};