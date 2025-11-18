import React from 'react';
import { Product } from '../types';
import { ArrowRight } from 'lucide-react';

const categories = [
  { id: '1', title: 'Dry Mixes', desc: 'Consistent, high-quality bases for cakes, donuts, and breads.', img: 'https://picsum.photos/400/300?random=1' },
  { id: '2', title: 'Fillings', desc: 'Fruit, cream, and specialty fillings that hold up perfectly.', img: 'https://picsum.photos/400/300?random=2' },
  { id: '3', title: 'Glazes & Icings', desc: 'The perfect finish. Shine, stability, and irresistible flavor.', img: 'https://picsum.photos/400/300?random=3' },
  { id: '4', title: 'Frozen Products', desc: 'Ready-to-bake and ready-to-serve solutions for efficiency.', img: 'https://picsum.photos/400/300?random=4' },
];

const ProductShowcase: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-base text-dawn-600 font-bold tracking-wide uppercase">Our Portfolio</h2>
          <p className="mt-2 text-3xl leading-8 font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
            Ingredients for Imagination
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Discover the complete range of high-quality bakery ingredients designed to help you grow your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <div key={cat.id} className="group relative bg-cream rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100">
              <div className="aspect-w-3 aspect-h-2 overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-dawn-600 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {cat.desc}
                </p>
                <div className="flex items-center text-dawn-600 text-sm font-semibold">
                  View Category <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="inline-flex items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dawn-500 transition-colors">
            Download Full Catalog
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
