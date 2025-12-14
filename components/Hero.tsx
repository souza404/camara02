import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import LiquidButton from './LiquidButton';
import BladeSeparator from './BladeSeparator';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video/Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10"></div>
        {/* Using a high-quality video simulation via image with ken-burns or actual video if available. 
            For reliability in this demo, I will use a very high quality architectural image with a subtle zoom animation 
            as reliable public hotlinkable videos are risky. */}
        <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=3270&auto=format&fit=crop" 
            alt="Luxury Architecture"
            className="w-full h-full object-cover animate-pulse-slow scale-110"
            style={{ animationDuration: '20s' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-5xl px-6 animate-fade-in-up">
        <h2 className="text-gold tracking-[0.4em] text-sm md:text-base font-semibold uppercase mb-6">
          Excellence in Living
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-8 leading-tight tracking-tight">
          Redefining <br />
          <span className="font-serif italic text-gold-light">Luxury</span> Real Estate
        </h1>
        <p className="text-gray-300 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          Discover a curated collection of the world's most extraordinary homes, where architectural mastery meets timeless elegance.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
           <LiquidButton icon={<ArrowRight size={16} />} onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}>
             View Collection
           </LiquidButton>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="text-gold w-8 h-8 opacity-70" />
      </div>

      {/* Blade Separator */}
      <div className="absolute bottom-0 left-0 w-full z-20">
         <BladeSeparator direction="up" className="text-obsidian" />
      </div>
    </section>
  );
};

export default Hero;