import React from 'react';
import * as Icons from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { FEATURES } from '../constants';
import { Feature } from '../types';

// Helper to render dynamic icons
const IconComponent = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (Icons as any)[name];
  return Icon ? <Icon className={className} strokeWidth={1} /> : null;
};

const Features: React.FC = () => {
  return (
    <SectionWrapper id="features" className="py-24 md:py-32 bg-obsidian relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h3 className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4">Why Choose Aura</h3>
          <h2 className="text-4xl md:text-5xl font-light text-white">Unrivaled Service</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature: Feature, idx) => (
            <div 
              key={feature.id} 
              className="glass-panel p-8 group hover:bg-white/5 transition-all duration-500 border-t border-transparent hover:border-gold/30"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform duration-500">
                <IconComponent name={feature.iconName} className="w-8 h-8" />
              </div>
              <h3 className="text-xl text-white font-medium mb-4">{feature.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Features;