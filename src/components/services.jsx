// src/pages/Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Heart } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const services = [
  { name: 'Seblak Original', desc: 'Rasa otentik dengan kerupuk, sayuran, dan bumbu rahasia.' },
  { name: 'Seblak Ceker Mercon', desc: 'Pedasnya nampol dengan tambahan ceker ayam yang empuk.' },
  { name: 'Seblak Seafood', desc: 'Kombinasi mewah dengan udang, cumi, dan bakso ikan.' },
];

const testimonials = [
  { name: 'Andini', quote: 'Seblaknya paling juara! Bumbunya medok, pedesnya pas. Bikin nagih banget!', rating: 5 },
  { name: 'Budi', quote: 'Tempat favorit buat nongkrong sambil makan seblak. Pelayanannya juga ramah.', rating: 5 },
  { name: 'Citra', quote: 'Varian seafoodnya the best! Isiannya gak pelit dan kuahnya seger banget.', rating: 5 },
];

export default function HomePage() {
  return (
    <div className="space-y-24 md:space-y-32 pb-24">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white text-center -mt-20">
        <div className="absolute inset-0 bg-hero-gradient opacity-90"></div>
        <div className="absolute inset-0 bg-dark opacity-20"></div>
        <div className="relative z-10 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
          >
            Sensasi Pedas yang <span className="text-secondary">Bikin Manja</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 max-w-2xl mx-auto text-lg md:text-xl"
          >
            Selamat datang di SEBLAK MANJA, tempat di mana rasa pedas bertemu kemewahan. Dibuat dari bahan pilihan dan resep turun-temurun.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8"
          >
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Lihat Menu Kami <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-primary">Menu Andalan Kami</h2>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">Cicipi varian terlaris yang selalu jadi rebutan.</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="text-center">
              <h3 className="text-xl font-bold">{service.name}</h3>
              <p className="mt-2 text-gray-600">{service.desc}</p>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="outline">Lihat Semua Menu</Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-primary">Kata Mereka yang Sudah Manja</h2>
            <p className="mt-2 text-lg text-gray-600">Kepuasan pelanggan adalah prioritas utama kami.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-secondary fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                <p className="mt-4 font-bold text-right">- {testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Final CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-primary text-white rounded-xl p-12"
        >
          <h2 className="text-white">Siap Dimanjakan oleh Rasa?</h2>
          <p className="mt-2 text-lg max-w-2xl mx-auto">Jangan tunda lagi kenikmatan seblak premium dari kami. Pesan sekarang dan rasakan bedanya!</p>
          <div className="mt-8">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Pesan Sekarang Juga
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}