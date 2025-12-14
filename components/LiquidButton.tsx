import React from 'react';

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  icon?: React.ReactNode;
}

const LiquidButton: React.FC<LiquidButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-medium transition-all duration-300 rounded-sm group";
  
  const variants = {
    primary: "glass-button text-white",
    secondary: "bg-gold text-obsidian hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.4)]",
    outline: "border border-gold text-gold hover:bg-gold hover:text-obsidian"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black/20"></span>
      <span className="relative flex items-center gap-2 tracking-widest uppercase text-sm">
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
      </span>
    </button>
  );
};

export default LiquidButton;