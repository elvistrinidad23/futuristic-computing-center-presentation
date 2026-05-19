import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const MixedDiagram = () => (
  <svg viewBox="0 0 500 280" fill="none" className="w-full h-full">
    <defs>
      <filter id="glowM">
        <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <linearGradient id="divider" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(123,47,255,0)" />
        <stop offset="50%" stopColor="rgba(123,47,255,0.8)" />
        <stop offset="100%" stopColor="rgba(123,47,255,0)" />
      </linearGradient>
    </defs>

    {/* Divider line */}
    <motion.rect x="248" y="20" width="2" height="240" fill="url(#divider)"
      animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />

    {/* Left: Centralized side */}
    <text x="100" y="18" textAnchor="middle" fill="rgba(0,212,255,0.5)" fontSize="9" fontFamily="monospace" fontWeight="bold">CENTRALIZADO</text>

    {/* Central server left */}
    <rect x="70" y="90" width="60" height="75" rx="5" fill="rgba(0,100,200,0.15)" stroke="#00d4ff" strokeWidth="2" filter="url(#glowM)" />
    {[0,1,2,3].map(i => (
      <motion.rect key={i} x="78" y={98 + i * 15} width="44" height="9" rx="2"
        fill="rgba(0,212,255,0.2)" stroke="rgba(0,212,255,0.3)" strokeWidth="0.5"
        animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
    ))}
    <motion.rect x="70" y="90" width="60" height="4" rx="1" fill="#00d4ff" filter="url(#glowM)"
      animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }} />
    <text x="100" y="180" textAnchor="middle" fill="rgba(0,212,255,0.5)" fontSize="8" fontFamily="monospace">CENTRAL</text>

    {/* Satellite nodes */}
    {[{ x: 20, y: 35 }, { x: 150, y: 35 }, { x: 20, y: 200 }, { x: 150, y: 200 }].map((n, i) => (
      <g key={`ln${i}`}>
        <motion.line
          x1={n.x + 18} y1={n.y + 14} x2={100} y2={127}
          stroke="#00d4ff" strokeWidth="1" strokeDasharray="5 3" strokeOpacity="0.4"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
        <circle cx={n.x + 18} cy={n.y + 14} r="16" fill="rgba(0,80,160,0.15)" stroke="rgba(0,212,255,0.4)" strokeWidth="1.5" />
        <motion.circle cx={n.x + 18} cy={n.y + 14} r="6" fill="rgba(0,150,255,0.3)" stroke="#00d4ff" strokeWidth="1"
          animate={{ scale: [0.9, 1.1, 0.9] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
      </g>
    ))}

    {/* Right: Decentralized side */}
    <text x="395" y="18" textAnchor="middle" fill="rgba(0,255,136,0.5)" fontSize="9" fontFamily="monospace" fontWeight="bold">DESCENTRALIZADO</text>

    {/* Multiple distributed servers */}
    {[
      { x: 280, y: 30 }, { x: 380, y: 30 },
      { x: 270, y: 140 }, { x: 375, y: 140 },
      { x: 325, y: 210 },
    ].map((s, i) => (
      <g key={`rs${i}`}>
        <rect x={s.x} y={s.y} width="55" height="40" rx="4"
          fill="rgba(0,150,100,0.12)" stroke="#00ff88" strokeWidth="1.5" filter="url(#glowM)" />
        {[0,1].map(j => (
          <motion.rect key={j} x={s.x + 5} y={s.y + 7 + j * 13} width="45" height="8" rx="2"
            fill="rgba(0,150,100,0.2)" stroke="rgba(0,255,136,0.2)" strokeWidth="0.5"
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 + j * 0.2 }} />
        ))}
        <motion.circle cx={s.x + 49} cy={s.y + 7} r="3" fill="#00ff88" filter="url(#glowM)"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.25 }} />
      </g>
    ))}

    {/* Connections between right nodes */}
    {[
      [307, 50, 380, 50], [307, 50, 297, 167], [435, 50, 402, 167],
      [297, 180, 352, 237], [430, 180, 352, 237], [297, 167, 402, 167],
    ].map(([x1, y1, x2, y2], i) => (
      <motion.line key={`rc${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="#00ff88" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="5 3"
        animate={{ strokeDashoffset: [0, -16] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
    ))}

    {/* Integration arrow */}
    <motion.path d="M 210 130 Q 249 110 249 130 Q 249 150 288 130"
      stroke="#7b2fff" strokeWidth="2" fill="none" filter="url(#glowM)"
      strokeDasharray="6 3"
      animate={{ strokeDashoffset: [0, -18] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} />
    <text x="249" y="108" textAnchor="middle" fill="rgba(123,47,255,0.8)" fontSize="8" fontFamily="monospace">INTEGRACIÓN</text>
  </svg>
);

export default function Slide06Mixed() {
  const advantages = [
    { title: 'Flexibilidad', desc: 'Adapta recursos según las necesidades de cada área.', color: '#7b2fff' },
    { title: 'Redundancia', desc: 'Combina control central con autonomía distribuida.', color: '#a855f7' },
    { title: 'Optimización', desc: 'Maximiza eficiencia reduciendo puntos de fallo.', color: '#c084fc' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(123,47,255,0.06)_0%,transparent_70%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.05)} className="mb-2">
        <span className="text-purple-400/60 text-xs font-mono tracking-[0.3em] uppercase">06 / Tipos › Mixtos</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.1)}
        className="text-3xl md:text-4xl font-black text-center mb-4"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #a855f7 50%, #7b2fff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Centros Mixtos
      </motion.h2>

      <motion.p {...fadeUp(0.18)} className="text-gray-400 text-sm text-center mb-5 max-w-xl">
        Los centros mixtos combinan lo mejor de ambos modelos para optimizar operaciones
      </motion.p>

      <motion.div {...fadeUp(0.22)} className="w-full max-w-4xl h-48 lg:h-56 mb-5">
        <MixedDiagram />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl w-full">
        {advantages.map((adv, i) => (
          <motion.div
            key={adv.title}
            {...fadeUp(0.3 + i * 0.1)}
            whileHover={{ scale: 1.04, y: -4 }}
            className="glass rounded-xl p-4 border border-purple-400/20 flex items-start gap-3"
          >
            <div className="w-3 h-3 rounded-full mt-0.5 flex-shrink-0" style={{ background: adv.color, boxShadow: `0 0 10px ${adv.color}` }} />
            <div>
              <h4 className="text-white font-semibold text-sm mb-1">{adv.title}</h4>
              <p className="text-gray-400 text-xs leading-relaxed">{adv.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
