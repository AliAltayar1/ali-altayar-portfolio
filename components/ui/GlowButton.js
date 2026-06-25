'use client';

import { motion } from 'framer-motion';

export default function GlowButton({ children, href, onClick, className = '', size = 'lg' }) {
  const sizeClasses = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      onClick={onClick}
      className={`
        relative inline-flex items-center justify-center
        ${sizeClasses[size]}
        font-heading font-semibold tracking-wide
        text-white bg-accent rounded-full
        animate-pulse-glow
        transition-all duration-300
        hover:brightness-110
        cursor-pointer
        ${className}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </Component>
  );
}
