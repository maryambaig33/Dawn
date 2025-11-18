import React from 'react';
import { Trend } from '../types';
import { Clock, Tag } from 'lucide-react';

const trends: Trend[] = [
  {
    id: 1,
    title: "The Rise of 'Newstalgia'",
    excerpt: "Classic flavors like birthday cake and s'mores are making a sophisticated comeback in 2025.",
    imageUrl: "https://picsum.photos/600/400?random=10",
    date: "Oct 12, 2024"
  },
  {
    id: 2,
    title: "Plant-Based Patisserie",
    excerpt: "How to replace eggs and butter without sacrificing the crumb structure in high-end pastries.",
    imageUrl: "https://picsum.photos/600/400?random=11",
    date: "Nov 05, 2024"
  },
  {
    id: 3,
    title: "Seasonal Spotlight: Winter Citrus",
    excerpt: "Brighten up your winter display case with blood orange, yuzu, and kumquat pairings.",
    imageUrl: "https://picsum.photos/600/400?random=12",
    date: "Dec 01, 2024"
  }
];

const TrendSpotlight: React.FC = () => {
  return (
    <section className="py-20 bg-dawn-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-base text-dawn-600 font-bold tracking-wide uppercase">Market Insights</h2>
            <p className="mt-2 text-3xl font-serif font-bold text-gray-900">
              What's Baking in the Industry
            </p>
          </div>
          <a href="#" className="hidden md:block text-dawn-600 font-semibold hover:text-dawn-800 transition-colors">
            View all insights &rarr;
          </a>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {trends.map((trend) => (
            <div key={trend.id} className="flex flex-col bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <div className="flex-shrink-0 relative h-48">
                 <img className="h-full w-full object-cover" src={trend.imageUrl} alt={trend.title} />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Trend
                 </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="flex items-center text-sm text-gray-400 mb-3 space-x-4">
                     <div className="flex items-center"><Clock size={14} className="mr-1"/> {trend.date}</div>
                     <div className="flex items-center text-dawn-500"><Tag size={14} className="mr-1"/> Insights</div>
                  </div>
                  <a href="#" className="block mt-2">
                    <p className="text-xl font-bold text-gray-900 hover:text-dawn-600 transition-colors">{trend.title}</p>
                    <p className="mt-3 text-base text-gray-500 leading-relaxed">{trend.excerpt}</p>
                  </a>
                </div>
                <div className="mt-6 flex items-center">
                   <div className="flex-shrink-0">
                      <a href="#" className="text-dawn-600 hover:text-dawn-700 font-medium text-sm">Read full article</a>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendSpotlight;
