'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Youtube, Twitter, Tv } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#picture', label: t.nav.image },
    { href: '#smart', label: t.nav.smart },
    { href: '#gaming', label: t.nav.gaming },
    { href: '#sport', label: t.nav.sport },
    { href: '#design', label: t.nav.design },
    { href: '#contact', label: t.nav.contact },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 mb-4"
            >
              <img 
                src="/images/simba/Simba.png" 
                alt="SIMBA Logo" 
                className="h-10 w-auto object-contain"
              />
            </motion.div>
            <p className="text-gray-600 text-sm">{t.footer.slogan}</p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-gray-900 font-semibold mb-4">{t.footer.links}</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="md:col-span-1">
            <h4 className="text-gray-900 font-semibold mb-4">{t.footer.follow}</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-white hover:bg-blue-600 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
