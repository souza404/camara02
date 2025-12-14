import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import LiquidButton from './LiquidButton';
import BladeSeparator from './BladeSeparator';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thank you for your inquiry. An Aura agent will contact you shortly.");
      setFormState({ email: '', phone: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="relative bg-obsidian-highlight">
      <div className="absolute top-0 w-full z-10 transform -translate-y-[99%]">
         <BladeSeparator direction="up" className="text-obsidian-highlight h-24" />
      </div>
      
      <SectionWrapper id="contact" className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-light text-white mb-6">Begin Your Journey</h2>
            <p className="text-gray-400 font-light text-lg">
              Contact us to schedule a private viewing or to discuss your property requirements.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="glass-panel p-8 md:p-12 rounded-sm shadow-2xl relative overflow-hidden">
             {/* Decorative shine */}
            <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-br from-transparent via-white/5 to-transparent rotate-12 pointer-events-none"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative z-10">
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-gold font-semibold">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 p-4 text-white focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="name@example.com"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-xs uppercase tracking-widest text-gold font-semibold">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formState.phone}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 p-4 text-white focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="space-y-2 mb-10 relative z-10">
              <label htmlFor="message" className="text-xs uppercase tracking-widest text-gold font-semibold">Message</label>
              <textarea
                id="message"
                name="message"
                required
                value={formState.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-black/40 border border-white/10 p-4 text-white focus:outline-none focus:border-gold/50 transition-colors resize-none"
                placeholder="I am interested in..."
              ></textarea>
            </div>

            <div className="text-center relative z-10">
              <LiquidButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
              </LiquidButton>
            </div>
          </form>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Contact;