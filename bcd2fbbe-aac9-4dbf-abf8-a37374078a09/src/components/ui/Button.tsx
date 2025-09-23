import React from 'react';
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  isMagnetic?: boolean;
  isTargetCursor?: boolean;
}
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  fullWidth = false,
  isMagnetic = false,
  isTargetCursor = true,
  ...props
}: ButtonProps) => {
  const baseStyles = 'font-medium rounded-md transition-all duration-300 focus:outline-none';
  const variantStyles = {
    primary: 'bg-black text-white hover:bg-gray-800',
    secondary: 'bg-white text-black border border-black hover:bg-gray-100',
    outline: 'bg-transparent text-black border border-black hover:bg-gray-100'
  };
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  const widthClass = fullWidth ? 'w-full' : '';
  const cursorClass = isTargetCursor ? 'cursor-target' : '';
  return <button type={type} className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthClass} ${cursorClass} ${className}`} onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>;
};
export default Button;