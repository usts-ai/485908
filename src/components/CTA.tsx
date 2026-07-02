import React from 'react';
import { motion } from 'framer-motion';
import { partners } from '../data/mockData';

const CTA: React.FC = () => {
  return (
    <section id="telecharger" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#0a0f1e]" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#40E0D0] blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#92FE9D] blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Prêt à développer votre réseau en Thaïlande ?
          </h2>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mb-10">
            Rejoignez des milliers d&apos;entrepreneurs et partenaires internationaux. Téléchargez
            SiamLink gratuitement sur iOS et Android.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <motion.a
              href="#telecharger"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#0a0f1e] rounded-2xl font-semibold w-full sm:w-auto justify-center"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <p className="text-xs opacity-60">Télécharger sur</p>
                <p className="text-base">App Store</p>
              </div>
            </motion.a>
            <motion.a
              href="#telecharger"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-2xl font-semibold w-full sm:w-auto justify-center hover:bg-white/20 transition-colors"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5h15c.83 0 1.5.67 1.5 1.5v17c0 .83-.67 1.5-1.5 1.5h-15c-.83 0-1.5-.67-1.5-1.5zm10-12.5v9l6-4.5-6-4.5z" />
              </svg>
              <div className="text-left">
                <p className="text-xs opacity-60">Disponible sur</p>
                <p className="text-base">Google Play</p>
              </div>
            </motion.a>
          </div>

          <div className="border-t border-white/10 pt-12">
            <p className="text-sm text-white/50 uppercase tracking-widest mb-8">
              Ils nous font confiance
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {partners.map((partner, i) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
                >
                  <p className="text-white font-semibold text-sm sm:text-base">{partner.name}</p>
                  <p className="text-white/40 text-xs mt-1">{partner.sector}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
