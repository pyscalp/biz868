// src/pages/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const menuItems = [
  { name: 'Seblak Original', price: '15k', desc: 'Rasa klasik yang tak pernah salah.', img: '/images/seblak-1.svg' },
  { name: 'Seblak Ceker Mercon', price: '18k', desc: 'Bagi pecinta pedas dan ceker empuk.', img: '/images/seblak-2.svg' },
  { name: 'Seblak Seafood', price: '25k', desc: 'Mewah dengan udang, cumi, dan bakso ikan.', img: '/images/seblak-3.svg' },
  { name: 'Seblak Komplit', price: '22k', desc: 'Semua ada! Ceker, sosis, bakso, dan sayuran.', img: '/images/seblak-4.svg' },
  { name: 'Seblak Sosis Bakso', price: '17k', desc: 'Kombinasi favorit anak-anak dan dewasa.', img: '/images/seblak-5.svg' },
  { name: 'Seblak Tulang', price: '20k', desc: 'Sensasi gurih dari tulang ayam pilihan.', img: '/images/seblak-6.svg' },
];

const pricingTiers = [
  { level: 'Level Manja', desc: 'Pedas ringan untuk pemula.', features: ['Level 1-2', 'Cocok untuk semua'] },
  { level: 'Level Galak', desc: 'Pedas menantang yang bikin melek.', features: ['Level 3-4', 'Paling populer'] },
  { level: 'Level Nangis', desc: 'Hanya untuk pemberani sejati.', features: ['Level 5', 'Tanggung sendiri risikonya!'] },
];

export default function ServicesPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Menu Section */}
        <section className="text-center">
          <h1 className="text-primary">Menu Pilihan SEBLAK MANJA</h1>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">Pilih varian favoritmu dan tentukan level pedasnya. Semua dibuat fresh setiap hari.</p>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <Card key={index} className="flex flex-col">
                <img src={item.img} alt={item.name} className="w-full h-48 object-cover rounded-t-lg" />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-gray-600 mt-2 flex-grow">{item.desc}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">{item.price}</span>
                    <Button>Pesan</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing/Levels Section */}
        <section className="text-center">
          <h2 className="text-primary">Tentukan Level Pedasmu!</h2>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">Dari yang ramah di lidah sampai yang bikin keringetan.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`border-2 rounded-xl p-8 flex flex-col ${index === 1 ? 'border-primary' : 'border-gray-200'}`}
              >
                <h3 className="text-2xl font-bold">{tier.level}</h3>
                <p className="mt-2 text-gray-600 flex-grow">{tier.desc}</p>
                <ul className="mt-6 space-y-2 text-left">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}