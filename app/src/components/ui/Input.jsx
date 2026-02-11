import React from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = React.forwardRef(({ className, label, error, icon, ...props }, ref) => {
    return (
        <div className="w-full space-y-2">
            {label && <label className="block text-sm font-medium text-text-secondary">{label}</label>}
            <div className="relative">
                {icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                        {icon}
                    </div>
                )}
                <input
                    ref={ref}
                    className={twMerge(clsx(
                        'w-full bg-bg-tertiary border border-gray-200 rounded-lg text-text-primary placeholder-text-muted',
                        'focus:outline-none focus:border-gold-primary input-glow transition-all duration-200',
                        'disabled:opacity-50 disabled:cursor-not-allowed',
                        icon ? 'pl-10 pr-4' : 'px-4',
                        'h-10 text-sm',
                        error && 'border-red-500 focus:border-red-500 focus:ring-red-200',
                        className
                    ))}
                    {...props}
                />
            </div>
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
