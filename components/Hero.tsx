import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-60"
          src="https://picsum.photos/1600/900" 
          alt="Artisan baker decorating a cake"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/70 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="lg:w-2/3">
          <div className="flex items-center space-x-2 mb-6">
            <span className="bg-dawn-600/90 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">New</span>
            <span className="text-gray-300 text-sm font-medium">2025 Pastry Trends Report Available</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            Partnering for <br />
            <span className="text-dawn-400">Bakery Success</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            From timeless ingredients to innovative insights, we provide everything you need to create moments that matter for your customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-dawn-600 hover:bg-dawn-700 transition-all shadow-lg hover:shadow-dawn-600/30">
              Explore Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="flex items-center justify-center px-8 py-4 border border-gray-500 text-base font-bold rounded-md text-white hover:bg-white/10 transition-all backdrop-blur-sm">
              View Inspiration
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
