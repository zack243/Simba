'use client';

import { motion } from 'framer-motion';
import { Trophy, Zap, Volume2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Football() {
  const { t } = useLanguage();

  const features = [
    { icon: Trophy, text: t.football.feature1 },
    { icon: Zap, text: t.football.feature2 },
    { icon: Volume2, text: t.football.feature3 },
  ];

  return (
    <section id="sport" className="py-20 md:py-32 bg-simba-dark relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-simba-dark to-blue-900/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              {t.football.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {t.football.description}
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
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <feature.icon size={24} className="text-green-400" />
                  </div>
                  <span className="text-white text-lg font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-green-500/20">
              <img
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80"
                alt="Football match on TV"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-simba-darker/80 via-transparent to-simba-darker/20" />

              {/* Live indicator */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 px-3 py-1 bg-red-600 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-white text-xs font-bold">LIVE</span>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-4 -right-4 px-4 py-2 glass rounded-full"
            >
              <span className="text-green-400 font-bold">HD Sports</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
