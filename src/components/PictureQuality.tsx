'use client';

import { motion } from 'framer-motion';
import { Sparkles, Eye, Palette } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PictureQuality() {
  const { t } = useLanguage();

  const features = [
    { icon: Sparkles, text: t.pictureQuality.feature1 },
    { icon: Eye, text: t.pictureQuality.feature2 },
    { icon: Palette, text: t.pictureQuality.feature3 },
  ];

  return (
    <section id="picture" className="py-20 md:py-32 bg-simba-dark relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              {t.pictureQuality.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {t.pictureQuality.description}
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <feature.icon size={24} className="text-cyan-400" />
                  </div>
                  <span className="text-white text-lg font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
              <img
                src="https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&q=80"
                alt="TV with colorful display"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-simba-darker/80 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 px-4 py-2 glass rounded-full"
            >
              <span className="text-cyan-400 font-bold">4K UHD</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
