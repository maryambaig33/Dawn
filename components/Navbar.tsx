import React, { useState } from 'react';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <div className="bg-dawn-600 text-white font-serif font-bold text-2xl px-3 py-1 rounded-sm tracking-tighter">
              DAWN
            </div>
            <span className="ml-2 text-sm font-semibold text-gray-500 tracking-widest hidden sm:block">FOODS</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-gray-700 hover:text-dawn-600 font-medium transition-colors">Products</a>
            <a href="#" className="text-gray-700 hover:text-dawn-600 font-medium transition-colors">Inspiration</a>
            <a href="#" className="text-gray-700 hover:text-dawn-600 font-medium transition-colors">Insights</a>
            <a href="#" className="text-gray-700 hover:text-dawn-600 font-medium transition-colors">About Us</a>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-400 hover:text-dawn-600 transition-colors">
              <Search size={20} />
            </button>
            <button className="text-gray-400 hover:text-dawn-600 transition-colors">
              <User size={20} />
            </button>
            <button className="relative text-gray-400 hover:text-dawn-600 transition-colors">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-dawn-600 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">0</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-dawn-600 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-dawn-600 hover:bg-dawn-50">Products</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-dawn-600 hover:bg-dawn-50">Inspiration</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-dawn-600 hover:bg-dawn-50">Insights</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-dawn-600 hover:bg-dawn-50">About Us</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
