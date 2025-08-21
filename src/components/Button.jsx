import React from 'react';

/**
 * Reusable Button Component
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content inside the button.
 * @param {() => void} [props.onClick] - The click handler.
 * @param {'primary' | 'outline'} [props.variant='primary'] - The button style variant.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {'submit' | 'button' | 'reset'} [props.type='button'] - The button type.
 */
export default function Button({ children, onClick, variant = 'primary', className = '', type = 'button' }) {
  const baseClasses = 'px-6 py-3 font-semibold rounded-full shadow-lg transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-accent hover:scale-105 focus:ring-primary',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      <span className="flex items-center justify-center">{children}</span>
    </button>
  );
}