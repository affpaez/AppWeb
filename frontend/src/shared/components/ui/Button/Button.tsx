import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md', 
    fullWidth = false,
    disabled,
    children,
    ...props 
  }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-opacity-20 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-cerrajeria-brown-primary text-white hover:bg-cerrajeria-brown-light focus:ring-cerrajeria-brown-primary shadow-lg hover:shadow-xl',
      secondary: 'bg-cerrajeria-beige text-cerrajeria-brown-primary hover:bg-cerrajeria-beige-light focus:ring-cerrajeria-beige',
      outline: 'border-2 border-cerrajeria-brown-primary text-cerrajeria-brown-primary hover:bg-cerrajeria-brown-primary hover:text-white focus:ring-cerrajeria-brown-primary',
      ghost: 'text-cerrajeria-brown-primary hover:bg-cerrajeria-beige-light focus:ring-cerrajeria-beige',
      danger: 'bg-danger text-white hover:bg-red-600 focus:ring-danger shadow-lg',
    };
    
    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';