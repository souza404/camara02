import React from 'react';

interface BladeSeparatorProps {
  direction?: 'up' | 'down';
  className?: string;
}

const BladeSeparator: React.FC<BladeSeparatorProps> = ({ direction = 'up', className = '' }) => {
  return (
    <div className={`w-full h-24 sm:h-32 absolute left-0 z-10 overflow-hidden ${className} pointer-events-none`}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block w-full h-full text-obsidian"
        style={{ transform: direction === 'down' ? 'rotate(180deg)' : 'none' }}
      >
        <path
          d="M600,120 L0,0 L1200,0 L600,120 Z" // Sharp triangle/blade shape
          className="fill-current"
        ></path>
        <path
          d="M600,120 L0,0"
          className="stroke-gold/30 stroke-1 fill-none"
        ></path>
        <path
          d="M600,120 L1200,0"
          className="stroke-gold/30 stroke-1 fill-none"
        ></path>
      </svg>
    </div>
  );
};

export default BladeSeparator;