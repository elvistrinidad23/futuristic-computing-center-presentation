import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const features = [
  { icon: '🔀', label: 'División en subsistemas', color: '#00ff88' },
  { icon: '⚡', label: 'Acceso inmediato a info', color: '#00ff88' },
  { icon: '🛡️', label: 'Subsistemas de reserva', color: '#00ff88' },
  { icon: '👤', label: 'Mayor dependencia del usuario', color: '#ff9800' },
  { icon: '📦', label: 'Más recursos materiales', color: '#ff9800' },
  { icon: '⚠️', label: 'Problemas técnicos por área', color: '#ff6b6b' },
];

const DistributedDiagram = () => (
  <svg viewBox="0 0 400 280" fill="none" className="w-full h-full">
    <defs>
      <filter id="glowD">
        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>

    {/* Server nodes - distributed layout */}
    {[
      { x: 40, y: 20, label: 'HQ' },
      { x: 280, y: 20, label: 'BR-1' },
      { x: 160, y: 100, label: 'HUB' },
      { x: 20, y: 180, label: 'BR-2' },
      { x: 310, y: 170, label: 'BR-3' },
      { x: 150, y: 220, label: 'DR' },
    ].map((s, i) => (
      <g key={i}>
        <rect x={s.x} y={s.y} width="80" height="55" rx="5"
          fill="rgba(0,150,100,0.12)" stroke="#00ff88" strokeWidth="1.5" filter="url(#glowD)" />
        {[0, 1, 2].map(j => (
          <motion.rect key={j} x={s.x + 6} y={s.y + 8 + j * 13} width={68} height={8} rx="2"
            fill="rgba(0,150,100,0.2)" stroke="rgba(0,255,136,0.2)" strokeWidth="0.5"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 1.5 + j * 0.3, repeat: Infinity, delay: i * 0.2 + j * 0.1 }} />
        ))}
        <motion.circle cx={s.x + 72} cy={s.y + 9} r="4" fill="#00ff88" filter="url(#glowD)"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }} />
        <text x={s.x + 40} y={s.y + 65} textAnchor="middle" fill="rgba(0,255,136,0.6)" fontSize="8" fontFamily="monospace">{s.label}</text>
      </g>
    ))}

    {/* Connection lines */}
    {[
      [80, 47, 160, 127], // HQ -> HUB
      [280, 47, 240, 127], // BR1 -> HUB
      [160, 152, 60, 207], // HUB -> BR2
      [240, 152, 310, 197], // HUB -> BR3
      [200, 155, 190, 247], // HUB -> DR
      [80, 47, 310, 47], // HQ <-> BR1 dashed
    ].map(([x1, y1, x2, y2], i) => (
      <g key={`conn${i}`}>
        <motion.line x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="#00ff88" strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
        {/* Data packet */}
        <motion.circle r="3.5" fill="#00ff88" filter="url(#glowD)"
          animate={{
            cx: [x1, x2, x1],
            cy: [y1, y2, y1],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }} />
      </g>
    ))}

    {/* Legend */}
    <circle cx="355" cy="30" r="5" fill="rgba(0,150,100,0.2)" stroke="#00ff88" strokeWidth="1.5" />
    <text x="365" y="34" fill="rgba(0,255,136,0.6)" fontSize="7" fontFamily="monospace">Subsistema</text>
    <line x1="348" y1="50" x2="365" y2="50" stroke="#00ff88" strokeWidth="1" strokeDasharray="4 2" strokeOpacity="0.5" />
    <text x="368" y="53" fill="rgba(0,255,136,0.4)" fontSize="7" fontFamily="monospace">Enlace</text>
  </svg>
);

export default function Slide05Decentralized() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,200,100,0.05)_0%,transparent_70%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.05)} className="mb-2">
        <span className="text-green-400/60 text-xs font-mono tracking-[0.3em] uppercase">05 / Tipos › Descentralizados</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.1)}
        className="text-3xl md:text-4xl font-black text-center mb-6"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00ff88 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Centros Descentralizados
      </motion.h2>

      <div className="flex flex-col lg:flex-row gap-6 max-w-5xl w-full items-center">
        {/* Diagram */}
        <motion.div {...fadeUp(0.2)} className="w-full lg:w-1/2 h-52 lg:h-64">
          <DistributedDiagram />
        </motion.div>

        {/* Features */}
        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-3">
          {features.map((feat, i) => (
            <motion.div
              key={feat.label}
              {...fadeUp(0.25 + i * 0.08)}
              whileHover={{ scale: 1.05 }}
              className="glass rounded-xl p-3 border border-white/5 flex items-center gap-3"
            >
              <div className="text-2xl">{feat.icon}</div>
              <span className="text-gray-200 text-xs font-medium leading-tight">{feat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        {...fadeUp(0.8)}
        className="mt-4 max-w-5xl w-full glass rounded-xl px-5 py-3 border border-green-400/15 flex items-center gap-3"
      >
        <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" style={{ boxShadow: '0 0 8px #00ff88' }} />
        <p className="text-gray-300 text-sm">
          Los centros descentralizados distribuyen el procesamiento en <span className="text-green-400 font-semibold">múltiples subsistemas independientes</span>, mejorando la disponibilidad y el acceso inmediato a la información.
        </p>
      </motion.div>
    </div>
  );
}
