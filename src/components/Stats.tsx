import React, { useRef, useEffect } from 'react';
import { motion, animate } from 'framer-motion';
import { stats } from '../data/mockData';

const AnimatedNumber: React.FC<{ value: string; delay: number }> = ({ value, delay }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, '');

  useEffect(() => {
    const controls = animate(0, numericPart, {
      duration: 2,
      delay,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) {
          const formatted = value.includes('.') ? v.toFixed(1) : String(Math.round(v));
          ref.current.textContent = formatted + suffix;
        }
      },
    });
    return controls.stop;
  }, [numericPart, suffix, delay, value]);

  return <span ref={ref}>0{suffix}</span>;
};

const Stats: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-r from-[#007BFF]/10 via-[#7B1FA2]/10 to-[#40E0D0]/10 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                <AnimatedNumber value={stat.value} delay={i * 0.15} />
              </div>
              <p className="mt-2 text-sm sm:text-base text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
