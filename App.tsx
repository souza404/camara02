import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PropertiesCarousel from './components/PropertiesCarousel';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-obsidian min-h-screen text-gray-200 font-sans selection:bg-gold selection:text-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <PropertiesCarousel />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;