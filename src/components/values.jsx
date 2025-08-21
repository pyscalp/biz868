// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Globe, Users } from 'lucide-react';
import Card from '../components/Card';

const values = [
  { icon: Heart, title: 'Rasa Otentik', desc: 'Kami menjaga resep asli dengan bumbu pilihan untuk cita rasa yang tak terlupakan.' },
  { icon: Globe, title: 'Bahan Berkualitas', desc: 'Hanya bahan segar dan berkualitas tinggi yang kami gunakan di setiap mangkuk seblak.' },
  { icon: Users, title: 'Pelayanan Terbaik', desc: 'Kepuasan Anda adalah prioritas kami. Kami melayani dengan hati dan senyuman.' },
];

const team = [
  { name: 'Chef Junaedi', role: 'Master Seblak Chef', img: '/images/seblak-2.svg' },
  { name: 'Mba Ririn', role: 'Spicy Level Specialist', img: '/images/seblak-3.svg' },
  { name: 'Mas Agus', role: 'Topping Innovator', img: '/images/seblak-5.svg' },
];

export default function AboutPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Company Story */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-primary">Kisah di Balik Semangkuk Seblak Manja</h1>
            <p className="mt-6 text-lg text-gray-600">
              SEBLAK MANJA lahir dari kecintaan kami terhadap kuliner khas Indonesia. Kami percaya bahwa seblak bukan sekadar makanan pedas, tetapi sebuah pengalaman rasa yang bisa dinikmati semua kalangan.
            </p>
            <p className="mt-4 text-gray-600">
              Berawal dari dapur rumahan, kami bereksperimen untuk menciptakan kuah seblak yang kaya rempah, pedas yang pas, dan isian yang melimpah. Nama "Manja" kami pilih karena kami ingin setiap suapan memanjakan lidah para pelanggan kami.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img src="/images/seblak-1.svg" alt="Ilustrasi Seblak Manja" className="w-full max-w-md rounded-lg" />
          </motion.div>
        </section>

        {/* Values Section */}
        <section className="text-center">
          <h2 className="text-primary">Nilai-Nilai Kami</h2>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">Tiga pilar yang menjadi fondasi SEBLAK MANJA.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                  <value.icon size={28} />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{value.title}</h3>
                <p className="mt-2 text-gray-600">{value.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="text-center">
          <h2 className="text-primary">Tim Dapur Juara</h2>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">Orang-orang di balik kelezatan setiap mangkuk seblak.</p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index}>
                <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full mx-auto" />
                <h3 className="mt-6 text-xl font-semibold">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}