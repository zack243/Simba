'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Clock, Monitor } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Gaming() {
  const { t } = useLanguage();

  const features = [
    { icon: Gamepad2, text: t.gaming.feature1 },
    { icon: Clock, text: t.gaming.feature2 },
    { icon: Monitor, text: t.gaming.feature3 },
  ];

  return (
    <section id="gaming" className="py-20 md:py-32 bg-simba-darker relative overflow-hidden">
      {/* Neon glow effects */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/30">
              <img
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80"
                alt="Gaming setup with TV"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-simba-darker/90 via-purple-900/20 to-transparent" />
            </div>

            {/* Gaming mode badge */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -left-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full"
            >
              <span className="text-white font-bold text-sm">GAMING MODE</span>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              {t.gaming.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {t.gaming.description}
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <feature.icon size={24} className="text-purple-400" />
                  </div>
                  <span className="text-white text-lg font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Specs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="px-4 py-2 glass rounded-lg text-center">
                <div className="text-2xl font-bold text-cyan-400">120Hz</div>
                <div className="text-xs text-gray-400">Refresh Rate</div>
              </div>
              <div className="px-4 py-2 glass rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-400">4K</div>
                <div className="text-xs text-gray-400">Resolution</div>
              </div>
              <div className="px-4 py-2 glass rounded-lg text-center">
                <div className="text-2xl font-bold text-green-400">1ms</div>
                <div className="text-xs text-gray-400">Response</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
