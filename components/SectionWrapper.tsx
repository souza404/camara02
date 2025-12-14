import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, className = '', id }) => {
  const { ref, isVisible } = useIntersectionObserver(0.15);

  return (
    <section id={id} ref={ref} className={`relative ${className}`}>
      <div
        className={`transition-all duration-1000 ease-out transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;