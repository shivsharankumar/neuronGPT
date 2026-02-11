import React from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = React.forwardRef(({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'gradient-gold text-white shadow-md hover:opacity-90 hover:shadow-lg hover:shadow-gold-primary/30',
        outline: 'bg-white border-2 border-gold-primary text-gold-primary hover:bg-gold-primary/5',
        ghost: 'text-text-secondary hover:bg-bg-tertiary',
        white: 'bg-white text-text-primary border border-gray-200 hover:bg-bg-tertiary',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
        icon: 'w-10 h-10 p-0 flex items-center justify-center',
    };

    return (
        <button
            ref={ref}
            className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
            {...props}
        >
            {children}
        </button>
    );
});

Button.displayName = 'Button';

export default Button;
