import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, HeartHandshake, BookOpen } from 'lucide-react';

const statsData = [
  {
    fallbackIcon: Award,
    displayNumber: 'Full-Stack',
    label: 'Systems & AI Stack',
    description: 'React 19, FastAPI backends, MongoDB, and Gemini Vision pipelines.',
    accent: 'gold',
  },
  {
    fallbackIcon: CheckCircle,
    displayNumber: '7+',
    label: 'Core Projects',
    description: 'Nukkad Retail AI, Recall Offline Search, Solve For Her, Sehat Link.',
    accent: 'electric',
  },
  {
    fallbackIcon: HeartHandshake,
    displayNumber: '100%',
    label: 'Offline AI Privacy',
    description: 'Zero data leakage via strictly on-device local embeddings & mesh protocols.',
    accent: 'gold',
  },
  {
    fallbackIcon: BookOpen,
    displayNumber: 'MAIT',
    label: 'B.Tech IT (Delhi)',
    description: 'Maharaja Agrasen Institute of Technology - Information Technology.',
    accent: 'electric',
  },
];

export default function Stats() {
  return (
    <section className="relative py-14 md:py-20 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-card group relative p-6 rounded-2xl shadow-glass-card hover:border-gold/40 transition-all duration-300"
            >
              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl p-2.5 flex items-center justify-center border transition-colors ${
                    stat.accent === 'gold'
                      ? 'bg-gold/10 border-gold/25 text-gold group-hover:bg-gold/20'
                      : 'bg-electric/10 border-electric/25 text-electric group-hover:bg-electric/20'
                  }`}>
                    <stat.fallbackIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono font-bold text-charcoalMuted/50 dark:text-creamMuted/50">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal dark:text-cream">
                    <span>{stat.displayNumber}</span>
                  </h3>
                  <h4 className="text-xs font-bold text-charcoal dark:text-cream uppercase tracking-wider">
                    {stat.label}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-charcoalMuted dark:text-creamMuted leading-relaxed font-normal">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
