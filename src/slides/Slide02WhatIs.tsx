import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: 'easeOut' as const } },
});

const cards = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="4" y="12" width="40" height="28" rx="4" stroke="#00d4ff" strokeWidth="2" fill="rgba(0,212,255,0.08)" />
        <rect x="10" y="18" width="28" height="4" rx="2" fill="#00d4ff" opacity="0.5" />
        <rect x="10" y="26" width="20" height="3" rx="1.5" fill="#00d4ff" opacity="0.3" />
        <rect x="10" y="32" width="14" height="3" rx="1.5" fill="#00d4ff" opacity="0.2" />
        <motion.circle cx="38" cy="14" r="5" fill="#00ff88" animate={{ opacity: [0.6,1,0.6] }} transition={{ duration: 2, repeat: Infinity }} />
      </svg>
    ),
    title: 'Apoyo Administrativo',
    desc: 'Hace la labor administrativa más segura, fluida y simplificada.',
    color: 'from-cyan-500/20 to-blue-600/20',
    border: 'border-cyan-400/30',
    glow: 'rgba(0,212,255,0.15)',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="18" stroke="#0066ff" strokeWidth="2" fill="rgba(0,100,255,0.08)" />
        <circle cx="24" cy="24" r="10" stroke="#0066ff" strokeWidth="1.5" strokeDasharray="4 2" fill="none" opacity="0.5" />
        <circle cx="24" cy="24" r="4" fill="#0066ff" />
        {[0,1,2,3,4,5].map(i => {
          const angle = (i * 60 * Math.PI) / 180;
          const x = 24 + 14 * Math.cos(angle);
          const y = 24 + 14 * Math.sin(angle);
          return <circle key={i} cx={x} cy={y} r="3" fill="#00d4ff" opacity="0.7" />;
        })}
      </svg>
    ),
    title: 'Centralización de Datos',
    desc: 'Centraliza y procesa la información de la empresa de forma eficiente.',
    color: 'from-blue-600/20 to-indigo-600/20',
    border: 'border-blue-400/30',
    glow: 'rgba(0,100,255,0.15)',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M24 4L8 12v14c0 10 7 18 16 20 9-2 16-10 16-20V12L24 4z" stroke="#7b2fff" strokeWidth="2" fill="rgba(123,47,255,0.08)" />
        <path d="M17 23l4 4 8-8" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Seguridad de Información',
    desc: 'Garantiza disponibilidad, integridad y confidencialidad de los datos.',
    color: 'from-purple-600/20 to-violet-700/20',
    border: 'border-purple-400/30',
    glow: 'rgba(123,47,255,0.15)',
  },
];

export default function Slide02WhatIs() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,212,255,0.08)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(123,47,255,0.08)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Section label */}
      <motion.div {...fadeUp(0.05)} className="mb-3">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">02 / Definición</span>
      </motion.div>

      {/* Title */}
      <motion.h2
        {...fadeUp(0.1)}
        className="text-3xl md:text-4xl font-black text-center mb-6"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        ¿Qué es un Centro de Cómputo?
      </motion.h2>

      {/* Main definition */}
      <motion.div
        {...fadeUp(0.2)}
        className="max-w-3xl w-full glass-strong rounded-2xl p-6 mb-8 border border-cyan-400/15 relative overflow-hidden"
        style={{ boxShadow: '0 0 40px rgba(0,212,255,0.08)' }}
      >
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50" />
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-cyan-400" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
          </div>
          <p className="text-gray-200 text-base md:text-lg leading-relaxed font-light">
            Un <span className="text-cyan-400 font-semibold">centro de cómputo</span> es una entidad dentro de una organización encargada de{' '}
            <span className="text-white font-medium">satisfacer las necesidades de información</span> de la empresa de manera{' '}
            <span className="text-cyan-300 font-medium">segura, organizada y eficiente</span>.
          </p>
        </div>

        {/* Animated pulse */}
        <motion.div
          className="absolute bottom-3 right-4 w-2 h-2 rounded-full bg-cyan-400"
          animate={{ opacity: [1, 0.2, 1], scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl w-full">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            {...fadeUp(0.35 + i * 0.12)}
            whileHover={{ scale: 1.04, y: -5 }}
            className={`glass rounded-2xl p-6 border ${card.border} cursor-pointer relative overflow-hidden bg-gradient-to-br ${card.color} group`}
            style={{ boxShadow: `0 0 30px ${card.glow}` }}
          >
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-50 transition-opacity" />
            
            <motion.div
              className="mb-4"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              {card.icon}
            </motion.div>
            
            <h3 className="text-white font-bold text-base mb-2">{card.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{card.desc}</p>

            {/* Corner glow */}
            <div
              className="absolute bottom-0 right-0 w-20 h-20 opacity-30 pointer-events-none"
              style={{ background: `radial-gradient(circle at 100% 100%, ${card.glow.replace('0.15', '0.4')}, transparent)` }}
            />
          </motion.div>
        ))}
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-8 right-8 w-24 h-24 opacity-10 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="45" stroke="#00d4ff" strokeWidth="1" strokeDasharray="8 4" />
          <circle cx="50" cy="50" r="30" stroke="#0066ff" strokeWidth="1" strokeDasharray="4 8" />
        </svg>
      </motion.div>
    </div>
  );
}
