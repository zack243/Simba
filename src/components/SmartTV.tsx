'use client';

import { motion } from 'framer-motion';
import { Play, Mic, Grid3X3 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function SmartTV() {
  const { t } = useLanguage();

  const features = [
    { icon: Play, text: t.smartTV.feature1 },
    { icon: Mic, text: t.smartTV.feature2 },
    { icon: Grid3X3, text: t.smartTV.feature3 },
  ];

  const apps = ['YouTube', 'Netflix', 'Prime Video', 'Disney+', 'Spotify'];

  return (
    <section id="smart" className="py-20 md:py-32 bg-simba-darker relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
              <img
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"
                alt="Smart TV interface"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-simba-darker/60 to-transparent" />
            </div>

            {/* App icons floating */}
            <div className="absolute -top-4 -right-4 flex flex-col gap-2">
              {apps.slice(0, 3).map((app, index) => (
                <motion.div
                  key={app}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="px-3 py-1 glass rounded-full text-xs text-white font-medium"
                >
                  {app}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              {t.smartTV.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {t.smartTV.description}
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
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <feature.icon size={24} className="text-green-400" />
                  </div>
                  <span className="text-white text-lg font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* App badges */}
            <div className="flex flex-wrap gap-2 mt-8">
              {apps.map((app) => (
                <span
                  key={app}
                  className="px-4 py-2 bg-white/5 rounded-full text-gray-300 text-sm border border-white/10"
                >
                  {app}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
