import React from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Badge = ({ className, variant = 'default', children, animate = false, ...props }) => {
    const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';

    const variants = {
        default: 'bg-bg-tertiary text-text-secondary',
        success: 'bg-green-100 text-green-700',
        warning: 'bg-yellow-100 text-yellow-700',
        error: 'bg-red-100 text-red-700',
        gold: 'bg-gold-primary/10 text-gold-dark',
        info: 'bg-blue-100 text-blue-700',
    };

    return (
        <span
            className={twMerge(clsx(baseStyles, variants[variant], animate && 'status-badge', className))}
            {...props}
        >
            {children}
        </span>
    );
};

export default Badge;
