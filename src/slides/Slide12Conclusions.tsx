import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: 'easeOut' as const } },
});

const conclusions = [
  { icon: '🏛️', text: 'Los centros de cómputo son esenciales para la operación organizacional moderna.', color: '#00d4ff', delay: 0.2 },
  { icon: '🔀', text: 'Existen varios tipos de centros según las necesidades y estructura de la organización.', color: '#0066ff', delay: 0.3 },
  { icon: '⚙️', text: 'Una organización eficiente mejora la productividad y calidad del servicio de TI.', color: '#7b2fff', delay: 0.4 },
  { icon: '🏗️', text: 'La infraestructura física robusta garantiza la seguridad y disponibilidad continua.', color: '#00ff88', delay: 0.5 },
  { icon: '📊', text: 'Los procesos y gestión sistemática aseguran calidad operativa y mejora continua.', color: '#ffaa00', delay: 0.6 },
];

const FinalNetworkSVG = () => (
  <svg viewBox="0 0 400 200" fill="none" className="w-full h-full opacity-30">
    <defs>
      <filter id="glowFin">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    {/* Background nodes */}
    {[
      { x: 50, y: 50 }, { x: 150, y: 30 }, { x: 280, y: 50 },
      { x: 350, y: 100 }, { x: 280, y: 160 }, { x: 150, y: 170 },
      { x: 50, y: 150 }, { x: 200, y: 100 },
    ].map((n, i) => (
      <g key={i}>
        <motion.circle cx={n.x} cy={n.y} r="18" fill="rgba(0,80,160,0.2)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2 + i * 0.3, repeat: Infinity }} />
        <motion.circle cx={n.x} cy={n.y} r="6" fill="rgba(0,212,255,0.5)"
          animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
      </g>
    ))}
    {/* Connections */}
    {[
      [50, 50, 150, 30], [150, 30, 280, 50], [280, 50, 350, 100],
      [350, 100, 280, 160], [280, 160, 150, 170], [150, 170, 50, 150],
      [50, 150, 50, 50], [200, 100, 50, 50], [200, 100, 350, 100],
      [200, 100, 150, 170], [200, 100, 280, 50],
    ].map(([x1, y1, x2, y2], i) => (
      <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="5 3"
        animate={{ strokeDashoffset: [0, -16] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
    ))}
  </svg>
);

export default function Slide12Conclusions() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      {/* Rich background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,100,255,0.15)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_10%,rgba(0,212,255,0.08)_0%,transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_90%,rgba(123,47,255,0.08)_0%,transparent_40%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Background network */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-2xl h-full max-h-64">
          <FinalNetworkSVG />
        </div>
      </div>

      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent"
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Corner brackets */}
      <div className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-cyan-400/40 rounded-tl" />
      <div className="absolute top-6 right-6 w-10 h-10 border-t-2 border-r-2 border-cyan-400/40 rounded-tr" />
      <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-cyan-400/40 rounded-bl" />
      <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-cyan-400/40 rounded-br" />

      <motion.div {...fadeUp(0.05)} className="mb-3">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">12 / Conclusiones</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.1)}
        className="text-3xl md:text-4xl font-black text-center mb-6"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 40%, #7b2fff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 20px rgba(0,212,255,0.3))',
        }}
      >
        Conclusiones
      </motion.h2>

      <div className="max-w-3xl w-full space-y-3 mb-6">
        {conclusions.map((c, i) => (
          <motion.div
            key={i}
            {...fadeUp(c.delay)}
            whileHover={{ x: 6, scale: 1.01 }}
            className="glass rounded-xl px-4 py-3 border border-white/5 flex items-start gap-3 relative overflow-hidden group"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `linear-gradient(90deg, ${c.color}08, transparent)` }} />
            <div className="text-xl flex-shrink-0">{c.icon}</div>
            <div className="flex-1">
              <p className="text-gray-200 text-sm leading-relaxed">{c.text}</p>
            </div>
            <div className="w-1 self-stretch rounded-full flex-shrink-0" style={{ background: c.color, opacity: 0.5 }} />
          </motion.div>
        ))}
      </div>

      {/* Final message */}
      <motion.div
        {...fadeUp(0.75)}
        className="glass-strong rounded-2xl px-8 py-4 border border-cyan-400/20 text-center relative overflow-hidden"
        style={{ boxShadow: '0 0 50px rgba(0,212,255,0.1)' }}
      >
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60" />
        <motion.p
          className="text-lg font-bold"
          style={{
            background: 'linear-gradient(135deg, #ffffff, #00d4ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🚀 El futuro de las organizaciones está en sus datos
        </motion.p>
        <p className="text-gray-400 text-sm mt-1">Sistemas de Información — 2025</p>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60" />
      </motion.div>

      {/* Floating particles decorative */}
      {[1, 2, 3, 4, 5].map(i => (
        <motion.div
          key={i}
          className="absolute pointer-events-none rounded-full"
          style={{
            width: 4 + i * 2,
            height: 4 + i * 2,
            background: i % 2 === 0 ? '#00d4ff' : '#7b2fff',
            left: `${10 + i * 18}%`,
            top: `${15 + (i % 3) * 25}%`,
            opacity: 0.3,
            boxShadow: `0 0 10px ${i % 2 === 0 ? '#00d4ff' : '#7b2fff'}`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}
