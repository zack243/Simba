'use client';

import { motion } from 'framer-motion';
import { Tv, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const products = [
  {
    id: '32',
    size: '32"',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&q=80',
  },
  {
    id: '43',
    size: '43"',
    image: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600&q=80',
  },
  {
    id: '55',
    size: '55"',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80',
  },
];

export default function Products() {
  const { t, language } = useLanguage();

  const getProductData = (id: string) => {
    switch (id) {
      case '32':
        return t.products.size32;
      case '43':
        return t.products.size43;
      case '55':
        return t.products.size55;
      default:
        return t.products.size32;
    }
  };

  return (
    <section id="products" className="py-20 md:py-32 bg-simba-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.15),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {t.products.title}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.products.subtitle}
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const data = getProductData(product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative bg-gradient-to-b from-white/10 to-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={data.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-simba-dark to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center space-x-2">
                        <Tv size={20} className="text-cyan-400" />
                        <span className="text-white font-bold text-xl">{product.size}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{data.name}</h3>
                    <p className="text-cyan-400 font-semibold mb-4">{data.specs}</p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {data.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-2 text-gray-400 text-sm">
                          <Check size={16} className="text-green-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-600 transition-all group-hover:shadow-lg group-hover:shadow-cyan-500/25">
                      <span>{t.products.cta}</span>
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
