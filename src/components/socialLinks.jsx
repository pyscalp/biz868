// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const socialLinks = [
  { icon: Mail, href: 'mailto:info@seblakmanja.com', label: 'Email' },
  { icon: Phone, href: 'tel:+6281234567890', label: 'Phone' },
  { icon: MapPin, href: '#', label: 'Location' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-dark text-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">SEBLAK MANJA</h3>
            <p className="text-gray-400">Pedasnya bikin manja, rasanya bikin nagih!</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Navigasi</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Galeri</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Hubungi Kami</h4>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} aria-label={link.label} className="text-gray-400 hover:text-primary transition-colors">
                  <link.icon size={24} />
                </a>
              ))}
            </div>
            <p className="text-gray-400 mt-4">Jl. Kenangan No. 123, Jakarta</p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {currentYear} SEBLAK MANJA. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}