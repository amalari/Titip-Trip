import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export interface ButtonProps {
  variant?: 'primary' | 'secondary';
  label: string;
  onPress?: () => void;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ variant = 'primary', label, onPress, onClick, className = '', type = 'button' }: ButtonProps) {
  const baseStyle = 'px-6 py-3 rounded-xl items-center justify-center active:opacity-80';
  const variantStyles = variant === 'primary' 
    ? 'bg-brand-600' 
    : 'bg-gray-200';
  
  const textStyle = variant === 'primary'
    ? 'text-white font-bold'
    : 'text-gray-800 font-bold';

  return (
    <TouchableOpacity 
      onPress={onPress || onClick} 
      className={`${baseStyle} ${variantStyles} ${className}`}
      activeOpacity={0.7}
    >
      <Text className={textStyle}>{label}</Text>
    </TouchableOpacity>
  );
}
