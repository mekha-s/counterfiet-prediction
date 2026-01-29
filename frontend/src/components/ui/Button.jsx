import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    icon: Icon,
    className = '',
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300';

    const variants = {
        primary: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg hover:shadow-indigo-500/30',
        secondary: 'bg-slate-800 text-white border border-slate-700 hover:bg-slate-700',
        outline: 'bg-transparent border-2 border-slate-600 text-slate-300 hover:border-indigo-500 hover:text-white',
        ghost: 'bg-transparent text-slate-400 hover:text-white hover:bg-slate-800/50',
        glass: 'glass-panel text-white hover:bg-white/10'
    };

    // Note: Since we are using vanilla CSS for global styles but I wrote tailwind-like classes in the variable, 
    // I need to ensure these map to actual CSS or use inline styles if I'm not using Tailwind. 
    // Wait, I said I would use Vanilla CSS but I'm writing Tailwind classes here.
    // Correction: I should use actual CSS modules or styled-components or inline styles if Tailwind isn't installed.
    // The user didn't ask for Tailwind explicitly but I can use it if I want. 
    // However, I didn't install Tailwind. I installed standard Vite React.
    // I will rewrite this to use CSS Modules or standard CSS classes defined in index.css.

    // Actually, for "Premium" feel without Tailwind, I should write proper CSS.
    // I'll stick to 'btn-primary' etc classes defined in index.css.

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`btn-${variant} ${className}`}
            {...props}
        >
            {Icon && <Icon size={20} />}
            {children}
        </motion.button>
    );
};

export default Button;
