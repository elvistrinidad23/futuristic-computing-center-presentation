import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: 'easeOut' as const } },
});

const CentralizedDiagram = () => (
  <svg viewBox="0 0 200 160" fill="none" className="w-full h-full">
    <defs>
      <filter id="glow3a">
        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    {/* Central server */}
    <rect x="80" y="55" width="40" height="50" rx="4" fill="rgba(0,212,255,0.15)" stroke="#00d4ff" strokeWidth="1.5" filter="url(#glow3a)" />
    <motion.rect x="88" y="63" width="24" height="4" rx="2" fill="#00d4ff"
      animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }} />
    <motion.rect x="88" y="71" width="24" height="4" rx="2" fill="#00d4ff"
      animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} />
    <motion.rect x="88" y="79" width="24" height="4" rx="2" fill="#00d4ff"
      animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }} />

    {/* Nodes */}
    {[
      { x: 15, y: 15 }, { x: 90, y: 10 }, { x: 165, y: 15 },
      { x: 10, y: 120 }, { x: 90, y: 135 }, { x: 165, y: 120 },
    ].map((pos, i) => (
      <g key={i}>
        <motion.line
          x1={pos.x + 15} y1={pos.y + 15} x2={100} y2={80}
          stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.4"
          strokeDasharray="4 3"
          animate={{ strokeDashoffset: [0, -14] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear', delay: i * 0.15 }}
        />
        <motion.circle cx={pos.x + 15} cy={pos.y + 15} r="12"
          fill="rgba(0,100,200,0.2)" stroke="#0066ff" strokeWidth="1.5"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity }} />
        <motion.circle cx={pos.x + 15} cy={pos.y + 15} r="4"
          fill="#00d4ff"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
      </g>
    ))}
  </svg>
);

const DecentralizedDiagram = () => (
  <svg viewBox="0 0 200 160" fill="none" className="w-full h-full">
    <defs>
      <filter id="glow3b">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    {[
      { x: 30, y: 30 }, { x: 130, y: 20 }, { x: 20, y: 110 },
      { x: 110, y: 100 }, { x: 165, y: 70 },
    ].map((pos, i) => (
      <g key={i}>
        <rect x={pos.x} y={pos.y} width="36" height="28" rx="4"
          fill="rgba(0,150,100,0.15)" stroke="#00ff88" strokeWidth="1.5" filter="url(#glow3b)" />
        <motion.rect x={pos.x + 4} y={pos.y + 6} width="28" height="3" rx="1.5" fill="#00ff88"
          animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
        <motion.rect x={pos.x + 4} y={pos.y + 12} width="20" height="3" rx="1.5" fill="#00ff88" opacity="0.5"
          animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }} />
        <motion.circle cx={pos.x + 30} cy={pos.y + 5} r="3"
          fill="#00ff88" filter="url(#glow3b)"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }} />
      </g>
    ))}
    {/* Connections */}
    {[
      [48, 44, 148, 34], [48, 124, 128, 114], [166, 44, 183, 84],
      [148, 48, 128, 100], [56, 60, 36, 110],
    ].map(([x1, y1, x2, y2], i) => (
      <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="#00ff88" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="4 3"
        animate={{ strokeDashoffset: [0, -14] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
    ))}
  </svg>
);

const MixedDiagram = () => (
  <svg viewBox="0 0 200 160" fill="none" className="w-full h-full">
    <defs>
      <filter id="glow3c">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    {/* Central */}
    <rect x="82" y="60" width="36" height="40" rx="4" fill="rgba(123,47,255,0.2)" stroke="#7b2fff" strokeWidth="1.5" filter="url(#glow3c)" />
    <motion.rect x="88" y="68" width="24" height="3" rx="1.5" fill="#7b2fff"
      animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }} />
    <motion.rect x="88" y="75" width="24" height="3" rx="1.5" fill="#a855f7"
      animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} />

    {/* Left: centralized nodes */}
    {[{ x: 10, y: 30 }, { x: 10, y: 110 }].map((p, i) => (
      <g key={`c${i}`}>
        <motion.line x1={p.x + 20} y1={p.y + 15} x2={82} y2={80}
          stroke="#00d4ff" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.5"
          animate={{ strokeDashoffset: [0, -14] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
        <circle cx={p.x + 20} cy={p.y + 15} r="14" fill="rgba(0,100,200,0.15)" stroke="#00d4ff" strokeWidth="1.5" />
        <motion.circle cx={p.x + 20} cy={p.y + 15} r="5" fill="#00d4ff"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
      </g>
    ))}

    {/* Right: distributed nodes */}
    {[{ x: 148, y: 15 }, { x: 158, y: 65 }, { x: 148, y: 115 }].map((p, i) => (
      <g key={`d${i}`}>
        <motion.line x1={p.x} y1={p.y + 14} x2={118} y2={80}
          stroke="#00ff88" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.5"
          animate={{ strokeDashoffset: [0, -14] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear', delay: i * 0.25 }} />
        <rect x={p.x} y={p.y} width="34" height="28" rx="4"
          fill="rgba(0,150,100,0.15)" stroke="#00ff88" strokeWidth="1.5" />
        <motion.circle cx={p.x + 28} cy={p.y + 5} r="3" fill="#00ff88" filter="url(#glow3c)"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
      </g>
    ))}
  </svg>
);

const types = [
  {
    label: 'Centralizado',
    desc: 'Un núcleo central que controla toda la infraestructura con mayor especialización.',
    color: 'from-cyan-600/10 to-blue-700/10',
    border: 'border-cyan-400/30',
    badge: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
    diagram: <CentralizedDiagram />,
  },
  {
    label: 'Descentralizado',
    desc: 'Múltiples subsistemas distribuidos con acceso inmediato a la información.',
    color: 'from-green-600/10 to-emerald-700/10',
    border: 'border-green-400/30',
    badge: 'text-green-400 bg-green-400/10 border-green-400/30',
    diagram: <DecentralizedDiagram />,
  },
  {
    label: 'Mixto',
    desc: 'Combina lo mejor de ambos modelos para optimizar las operaciones.',
    color: 'from-purple-600/10 to-violet-700/10',
    border: 'border-purple-400/30',
    badge: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
    diagram: <MixedDiagram />,
  },
];

export default function Slide03Types() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,100,255,0.08)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <motion.div {...fadeUp(0.05)} className="mb-2">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">03 / Tipos</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.1)}
        className="text-3xl md:text-4xl font-black text-center mb-3"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Tipos de Centros de Cómputo
      </motion.h2>

      <motion.p {...fadeUp(0.2)} className="text-gray-400 text-base text-center mb-8 max-w-xl">
        Los centros de cómputo se clasifican según su arquitectura de distribución de recursos e información.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl w-full">
        {types.map((type, i) => (
          <motion.div
            key={type.label}
            {...fadeUp(0.3 + i * 0.12)}
            whileHover={{ scale: 1.03, y: -6 }}
            className={`glass rounded-2xl border ${type.border} overflow-hidden bg-gradient-to-br ${type.color} relative group cursor-pointer`}
          >
            <div className="h-44 p-4">
              {type.diagram}
            </div>
            <div className="px-5 pb-5">
              <div className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold mb-2 ${type.badge}`}>
                {type.label}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{type.desc}</p>
            </div>
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
