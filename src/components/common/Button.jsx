import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  onClick,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1.5 gap-1.5',
    md: 'text-sm px-3.5 py-2 gap-2',
    lg: 'text-base px-4 py-2.5 gap-2.5',
    icon: 'p-2 text-sm',
  };

  const variantStyles = {
    primary: 'bg-[#202123] text-white hover:bg-[#343541] focus:ring-[#202123]',
    secondary: 'bg-white border border-[#E5E7EB] text-[#202123] hover:bg-[#F0F0F0] focus:ring-[#E5E7EB]',
    outline: 'border border-[#E5E7EB] text-[#202123] hover:bg-[#F0F0F0] focus:ring-[#E5E7EB]',
    ghost: 'text-[#202123] hover:bg-[#F0F0F0] focus:ring-[#E5E7EB]',
    accent: 'bg-[#16A36A] text-white hover:bg-[#138858] focus:ring-[#16A36A]',
    danger: 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 focus:ring-red-500',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4 shrink-0" />}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
