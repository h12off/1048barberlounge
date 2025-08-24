
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-brand-accent text-brand-dark font-bold py-3 px-8 rounded-sm hover:bg-brand-accent-dark transition-colors duration-300 ease-in-out ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
