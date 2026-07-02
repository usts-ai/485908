import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { steps } from '../data/mockData';

const HowItWorks: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="comment" className="relative py-20 sm:py-28 bg-[#0d1225] overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#7B1FA2]/30 blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-[#007BFF]/20 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-widest">
            Comment ça marche
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Trois étapes vers le{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              succès
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <motion.button
                key={step.step}
                type="button"
                onClick={() => setActive(i)}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                  active === i
                    ? 'bg-white/10 border-[#40E0D0]/50 shadow-lg shadow-[#40E0D0]/10'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`text-2xl font-bold ${
                      active === i
                        ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent'
                        : 'text-gray-600'
                    }`}
                  >
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-[#007BFF]/20"
              >
                <img
                  src={steps[active].image}
                  alt={steps[active].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#40E0D0]/20 text-[#40E0D0] text-xs font-semibold mb-2">
                    Étape {steps[active].step}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{steps[active].title}</h3>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-6">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active === i ? 'w-8 bg-[#40E0D0]' : 'w-4 bg-white/20'
                  }`}
                  aria-label={`Étape ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
