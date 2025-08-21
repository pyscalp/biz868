// src/pages/Contact.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/Button';

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    // In a real app, you would handle form submission here, e.g., send to an API.
    if (typeof window !== 'undefined') {
      alert(`Terima kasih, ${data.name}! Pesan Anda telah kami terima.`);
    }
    console.log(data);
  };

  const contactInfo = [
    { icon: Mail, text: 'info@seblakmanja.com', href: 'mailto:info@seblakmanja.com' },
    { icon: Phone, text: '+62 812 3456 7890', href: 'tel:+6281234567890' },
    { icon: MapPin, text: 'Jl. Kenangan No. 123, Jakarta', href: '#' },
  ];

  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-primary">Hubungi Kami</h1>
          <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
            Punya pertanyaan, saran, atau kritik? Kami siap mendengarkan.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama tidak boleh kosong' })}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', { required: 'Email tidak boleh kosong', pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' } })}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="4"
                  {...register('message', { required: 'Pesan tidak boleh kosong' })}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                ></textarea>
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
              </div>
              <div>
                <Button type="submit" className="w-full">
                  Kirim Pesan <Send className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold mb-4">Info Kontak</h2>
              <ul className="space-y-4">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <item.icon className="w-6 h-6 text-primary mr-4" />
                    <a href={item.href} className="text-gray-700 hover:text-primary">{item.text}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Lokasi Kami</h2>
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195983147689!3d-6.194741395514856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f428a6d2713d%3A0x2e74f2345f6b6b0e!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678886335123!5m2!1sen!2sid"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi SEBLAK MANJA"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}