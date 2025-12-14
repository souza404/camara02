import React from 'react';
import SectionWrapper from './SectionWrapper';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="py-24 md:py-32 bg-obsidian relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-gold/50"></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-gold/50"></div>
                <img 
                    src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" 
                    alt="Interior Design" 
                    className="w-full h-[600px] object-cover filter grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                />
            </div>
            
            <div className="space-y-8">
                <h3 className="text-gold tracking-[0.3em] uppercase text-sm font-bold">Our Philosophy</h3>
                <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
                    We don't just sell homes.<br />
                    We curate <span className="text-gold-dim italic font-serif">lifestyles</span>.
                </h2>
                <div className="h-px w-24 bg-gold"></div>
                <p className="text-gray-400 leading-relaxed font-light text-lg">
                    Aura Luxury Estates represents the pinnacle of high-end real estate. With decades of experience in the global market, we connect discerning buyers with properties that are not merely structures, but works of art.
                </p>
                <p className="text-gray-400 leading-relaxed font-light text-lg">
                    Our approach is rooted in discretion, precision, and an unyielding commitment to excellence. Whether you seek a penthouse in the sky or a sanctuary by the sea, Aura is your gateway to the extraordinary.
                </p>

                <div className="grid grid-cols-2 gap-8 pt-8">
                    <div>
                        <div className="text-3xl font-light text-gold mb-2">250+</div>
                        <div className="text-gray-500 text-sm tracking-wider uppercase">Exclusive Listings</div>
                    </div>
                    <div>
                        <div className="text-3xl font-light text-gold mb-2">$4.5B</div>
                        <div className="text-gray-500 text-sm tracking-wider uppercase">Volume Sold</div>
                    </div>
                </div>
            </div>
        </div>
    </SectionWrapper>
  );
};

export default About;