import React from 'react';
import { motion } from 'framer-motion';

const AppPreview: React.FC = () => {
  const screens = [
    {
      title: 'Découvrir',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=700&fit=crop&q=80',
      label: 'Réseau professionnel',
    },
    {
      title: 'Messagerie',
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=700&fit=crop&q=80',
      label: 'Échanges sécurisés',
    },
    {
      title: 'Profil',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=700&fit=crop&q=80',
      label: 'Identité vérifiée',
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 bg-[#0a0f1e] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-widest">
            Aperçu
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Une expérience{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              mobile fluide
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Interface épurée et intuitive, conçue pour une navigation sans friction sur iOS et Android.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-4 lg:gap-8">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className={`relative ${i === 1 ? 'sm:scale-110 sm:z-10' : 'sm:opacity-80'}`}
            >
              <div className="w-[200px] sm:w-[220px] lg:w-[260px] aspect-[9/19] rounded-[2.5rem] border-[3px] border-gray-700 bg-[#111827] shadow-xl overflow-hidden">
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/90 via-[#0a0f1e]/20 to-transparent" />
                <div className="absolute bottom-5 left-4 right-4">
                  <p className="text-white font-semibold text-sm">{screen.title}</p>
                  <p className="text-gray-400 text-xs">{screen.label}</p>
                </div>
              </div>
              {i === 1 && (
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#0a0f1e] text-xs font-bold"
                >
                  Populaire
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap justify-center gap-4 sm:gap-8"
        >
          {['Profils vérifiés', 'Notifications temps réel', 'Géolocalisation', 'OAuth sécurisé'].map(
            (tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
              >
                {tag}
              </motion.span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default AppPreview;
