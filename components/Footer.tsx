import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/5 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
           <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-2xl font-light tracking-[0.2em] text-white">
                    AURA
                </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
                Elevating the standard of luxury living through exceptional properties and unparalleled service.
            </p>
        </div>

        <div>
            <h4 className="text-white text-sm uppercase tracking-widest font-semibold mb-6">Navigate</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#properties" className="hover:text-gold transition-colors">Collection</a></li>
                <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
                <li><a href="#features" className="hover:text-gold transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
        </div>

        <div>
            <h4 className="text-white text-sm uppercase tracking-widest font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
                <li>123 Luxury Lane, Beverly Hills</li>
                <li>CA 90210, United States</li>
                <li>+1 (888) AURA-EST</li>
                <li>concierge@auraestates.com</li>
            </ul>
        </div>

        <div>
            <h4 className="text-white text-sm uppercase tracking-widest font-semibold mb-6">Social</h4>
            <div className="flex justify-center md:justify-start gap-6">
                <a href="#" className="text-gray-500 hover:text-gold transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-gold transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-gold transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-gold transition-colors"><Linkedin size={20} /></a>
            </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
        &copy; {new Date().getFullYear()} Aura Luxury Estates. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;