// ============================================
// shared/ui/Input/Input.tsx
// ============================================
import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className,
    label,
    error,
    icon,
    iconPosition = 'left',
    id,
    ...props 
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={inputId} 
            className="block text-lg font-medium mb-3 text-cerrajeria-brown-primary"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cerrajeria-brown-light">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full py-4 text-base border-2 rounded-xl outline-none transition-all duration-200',
              'bg-neutral placeholder:text-gray-400',
              'border-cerrajeria-green-medium',
              'focus:border-cerrajeria-brown-primary focus:bg-white',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              error && 'border-danger focus:border-danger',
              icon && iconPosition === 'left' && 'pl-12 pr-4',
              icon && iconPosition === 'right' && 'pl-4 pr-12',
              !icon && 'px-4',
              className
            )}
            {...props}
          />
          
          {icon && iconPosition === 'right' && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cerrajeria-brown-light">
              {icon}
            </div>
          )}
        </div>
        
        {error && (
          <p className="text-red-600 text-xs mt-1">{error}</p>

        )}
      </div>
    );
  }
);

Input.displayName = 'Input';