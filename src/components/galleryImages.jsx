// src/pages/Gallery.jsx
import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  { src: '/images/seblak-1.svg', alt: 'Seblak Original dalam mangkuk' },
  { src: '/images/seblak-2.svg', alt: 'Seblak Ceker Mercon super pedas' },
  { src: '/images/seblak-3.svg', alt: 'Seblak Seafood dengan isian melimpah' },
  { src: '/images/seblak-4.svg', alt: 'Seblak Komplit dengan aneka topping' },
  { src: '/images/seblak-5.svg', alt: 'Detail topping sosis dan bakso' },
  { src: '/images/seblak-6.svg', alt: 'Kuah merah menyala level pedas juara' },
];

export default function GalleryPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-primary">Galeri Kenikmatan</h1>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
            Lihat lebih dekat kelezatan dan keseruan di SEBLAK MANJA. Setiap gambar adalah undangan untuk mencicipi.
          </p>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-end p-4">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {image.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}