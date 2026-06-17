'use client';

import { motion } from 'framer-motion';
import { Minimize2, Sparkles, Wrench } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Design() {
  const { t } = useLanguage();

  const features = [
    { icon: Minimize2, text: t.design.feature1 },
    { icon: Sparkles, text: t.design.feature2 },
    { icon: Wrench, text: t.design.feature3 },
  ];

  return (
    <section id="design" className="py-20 md:py-32 bg-simba-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.15),transparent_50%)]" />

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
              {t.design.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {t.design.description}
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

          {/* Images - TV from different angles */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main TV image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10">
              <img
                src="https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800&q=80"
                alt="Elegant TV design front view"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-simba-darker/60 to-transparent" />
            </div>

            {/* Side view floating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="absolute -bottom-8 -left-8 w-48 rounded-xl overflow-hidden shadow-xl glass"
            >
              <img
                src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80"
                alt="TV side view showing thin design"
                className="w-full h-auto"
              />
            </motion.div>

            {/* Thinness indicator */}
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-1/2 -right-4 transform -translate-y-1/2"
            >
              <div className="glass px-3 py-2 rounded-lg">
                <div className="text-xs text-gray-400">Ultra Slim</div>
                <div className="text-lg font-bold text-cyan-400">25mm</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
