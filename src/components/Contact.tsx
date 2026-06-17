'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      href: 'https://wa.me/1234567890',
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:shadow-green-500/25',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://facebook.com',
      color: 'from-blue-600 to-blue-700',
      hoverColor: 'hover:shadow-blue-500/25',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com',
      color: 'from-pink-500 via-purple-500 to-indigo-500',
      hoverColor: 'hover:shadow-pink-500/25',
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-simba-darker relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(59,130,246,0.2),transparent_50%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {t.contact.title}
          </h2>
          <p className="text-gray-400 text-lg">
            {t.contact.description}
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-6"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`flex flex-col items-center p-8 glass rounded-2xl border border-white/10 transition-all ${link.hoverColor} hover:shadow-lg`}
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${link.color} flex items-center justify-center mb-4`}>
                <link.icon size={28} className="text-white" />
              </div>
              <span className="text-white font-semibold text-lg">{link.name}</span>
              <span className="text-gray-400 text-sm mt-2">
                {link.name === 'WhatsApp' ? t.contact.whatsapp : 
                 link.name === 'Facebook' ? t.contact.facebook : 
                 t.contact.instagram}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Mail size={18} className="text-cyan-400" />
              <span>contact@simbatv.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone size={18} className="text-cyan-400" />
              <span>+243 XXX XXX XXX</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={18} className="text-cyan-400" />
              <span>Kinshasa, RDC</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
