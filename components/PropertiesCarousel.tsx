import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Maximize, Bed, Bath } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import LiquidButton from './LiquidButton';
import BladeSeparator from './BladeSeparator';
import { PROPERTIES } from '../constants';

const PropertiesCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % PROPERTIES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + PROPERTIES.length) % PROPERTIES.length);
  };

  const currentProperty = PROPERTIES[currentIndex];

  return (
    <div className="relative bg-obsidian-surface pt-0 pb-24">
      {/* Top Transition */}
      <div className="absolute top-0 w-full z-10 transform -translate-y-full">
         <BladeSeparator direction="up" className="text-obsidian-surface h-16 sm:h-24" />
      </div>

      <SectionWrapper id="properties" className="pt-24 md:pt-32">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
                <h3 className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4">The Collection</h3>
                <h2 className="text-4xl md:text-5xl font-light text-white">Featured Properties</h2>
            </div>
            <div className="flex gap-4">
                <button 
                    onClick={prevSlide}
                    className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all duration-300 backdrop-blur-sm"
                >
                    <ArrowLeft size={20} />
                </button>
                <button 
                    onClick={nextSlide}
                    className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all duration-300 backdrop-blur-sm"
                >
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>

        {/* Carousel Content */}
        <div className="relative h-[600px] md:h-[700px] w-full overflow-hidden group">
            {/* Background Image with Transition */}
            {PROPERTIES.map((prop, idx) => (
                <div 
                    key={prop.id}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                        idx === currentIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                    <img 
                        src={prop.image} 
                        alt={prop.title} 
                        className="w-full h-full object-cover transform scale-105"
                    />
                </div>
            ))}

            {/* Property Details Overlay */}
            <div className="absolute bottom-0 left-0 w-full z-20 bg-gradient-to-t from-black via-black/80 to-transparent pt-32 pb-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                    <div className="space-y-4 animate-fade-in-up">
                        <div className="flex items-center gap-2 text-gold">
                            <MapPin size={16} />
                            <span className="text-sm tracking-wider uppercase">{currentProperty.location}</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-light text-white">{currentProperty.title}</h3>
                        <p className="text-2xl text-gold-light font-light">{currentProperty.price}</p>
                    </div>

                    <div className="flex flex-col gap-8 md:items-end animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="glass-panel p-6 flex gap-8 rounded-sm">
                            <div className="flex flex-col items-center">
                                <Bed className="text-gold mb-2" size={20} />
                                <span className="text-white font-medium">{currentProperty.beds}</span>
                                <span className="text-xs text-gray-400 uppercase">Beds</span>
                            </div>
                            <div className="w-px bg-white/10"></div>
                            <div className="flex flex-col items-center">
                                <Bath className="text-gold mb-2" size={20} />
                                <span className="text-white font-medium">{currentProperty.baths}</span>
                                <span className="text-xs text-gray-400 uppercase">Baths</span>
                            </div>
                            <div className="w-px bg-white/10"></div>
                            <div className="flex flex-col items-center">
                                <Maximize className="text-gold mb-2" size={20} />
                                <span className="text-white font-medium">{currentProperty.sqft}</span>
                                <span className="text-xs text-gray-400 uppercase">Sq Ft</span>
                            </div>
                        </div>
                        <LiquidButton variant="outline">View Details</LiquidButton>
                    </div>
                </div>
            </div>
            
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-30">
                <div 
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${((currentIndex + 1) / PROPERTIES.length) * 100}%` }}
                ></div>
            </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default PropertiesCarousel;