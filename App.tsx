import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import TrendSpotlight from './components/TrendSpotlight';
import BakerAssistant from './components/BakerAssistant';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ProductShowcase />
        <TrendSpotlight />
      </main>
      <Footer />
      <BakerAssistant />
    </div>
  );
}

export default App;
