import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center text-white font-serif font-bold text-2xl mb-4">
              DAWN <span className="ml-2 text-sm font-sans font-normal text-gray-400 mt-1">FOODS</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Inspiring bakery success every day. We provide the ingredients, insights, and expertise you need to create your next masterpiece.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-100 tracking-wider uppercase mb-4">Products</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Dry Mixes</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Fillings</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Glazes & Icings</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Frozen</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Decorations</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-100 tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-dawn-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Investors</a></li>
              <li><a href="#" className="hover:text-dawn-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-gray-100 tracking-wider uppercase mb-4">Stay Inspired</h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to our newsletter for the latest trends and recipes.
            </p>
            <form className="flex flex-col space-y-2">
              <div className="relative">
                 <Mail className="absolute left-3 top-2.5 text-gray-500" size={16} />
                 <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-gray-800 text-white border border-gray-700 rounded py-2 pl-10 pr-4 focus:outline-none focus:border-dawn-500 text-sm"
                />
              </div>
              <button type="submit" className="w-full bg-dawn-600 hover:bg-dawn-700 text-white py-2 rounded text-sm font-bold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2025 Dawn Foods. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
