import React from 'react';

export interface ButtonProps {
  variant?: 'primary' | 'secondary';
  label: string;
  onPress?: () => void;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ variant = 'primary', label, onPress, onClick, className = '', type = 'button' }: ButtonProps) {
  const baseStyle = 'px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-sm active:scale-95';
  const variantStyles = variant === 'primary' 
    ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand-500/20' 
    : 'bg-gray-100 text-gray-800 hover:bg-gray-200';

  return (
    <button 
      type={type}
      className={`${baseStyle} ${variantStyles} ${className}`}
      onClick={onPress || onClick}
    >
      {label}
    </button>
  );
}
