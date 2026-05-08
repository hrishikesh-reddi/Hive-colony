import React from 'react';
import { cn } from '../../lib/utils';
import { HTMLMotionProps, motion } from 'framer-motion';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag"> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  fullWidth,
  children,
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';
  
  const variants = {
    primary: 'bg-amber-500 text-black shadow-lg shadow-amber-500/20 hover:bg-amber-400',
    secondary: 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/5',
    ghost: 'hover:bg-white/5 text-slate-400 hover:text-white',
    glass: 'glass hover:bg-white/10 text-slate-200',
    outline: 'border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white'
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-10 px-6 text-sm',
    lg: 'h-12 px-8 text-base'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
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
    </motion.button>
  );
}
