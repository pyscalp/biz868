// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ShoppingCart } from 'lucide-react';
import Button from './Button';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Menu', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

const NavLinkItem = ({ path, name, onClick }) => (
  <NavLink
    to={path}
    onClick={onClick}
    className={({ isActive }) =>
      `relative font-semibold transition-colors duration-300 ${
        isActive ? 'text-primary' : 'text-dark hover:text-primary'
      }`
    }
  >
    {({ isActive }) => (
      <>
        {name}
        {isActive && (
          <motion.div
            className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary"
            layoutId="underline"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        )}
      </>
    )}
  </NavLink>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setIsScrolled(window.scrollY > 10);
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-2xl font-extrabold text-primary">
            SEBLAK MANJA
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLinkItem key={link.path} {...link} />
            ))}
          </div>

          <div className="hidden lg:block">
            <Button>
              <ShoppingCart className="w-4 h-4 mr-2" /> Order Sekarang
            </Button>
          </div>

          <div className="lg:hidden">
            <button onClick={toggleMenu} aria-label="Toggle Menu">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg"
        >
          <div className="flex flex-col items-center space-y-6 py-8">
            {navLinks.map((link) => (
              <NavLinkItem key={link.path} {...link} onClick={() => setIsOpen(false)} />
            ))}
            <Button onClick={() => setIsOpen(false)}>
              <ShoppingCart className="w-4 h-4 mr-2" /> Order Sekarang
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  );
}