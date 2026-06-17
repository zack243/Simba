'use client';

import { motion } from 'framer-motion';
import { Users, Heart, Home } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Family() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-simba-darker relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-900/10 via-simba-darker to-simba-darker" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-orange-500/10">
              <img
                src="https://images.unsplash.com/photo-1583339522870-0d9f7af965f5?w=800&q=80"
                alt="Family watching TV"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-simba-darker/60 to-transparent" />
            </div>

            {/* Floating icons */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-4 right-4 w-12 h-12 glass rounded-full flex items-center justify-center"
            >
              <Heart size={24} className="text-orange-400" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute bottom-4 left-4 w-12 h-12 glass rounded-full flex items-center justify-center"
            >
              <Home size={24} className="text-cyan-400" />
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 glass rounded-full mb-6">
              <Users size={18} className="text-orange-400" />
              <span className="text-white text-sm">Family Time</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              {t.family.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {t.family.description}
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center space-x-2 px-4 py-2 glass rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-gray-300 text-sm">Suitable for all ages</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 glass rounded-full">
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-gray-300 text-sm">Educational content</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 glass rounded-full">
                <span className="w-2 h-2 bg-purple-500 rounded-full" />
                <span className="text-gray-300 text-sm">Parental controls</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
