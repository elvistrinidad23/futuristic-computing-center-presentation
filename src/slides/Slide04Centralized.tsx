import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const features = [
  { icon: '⚡', label: 'Mayor especialización', color: '#00d4ff' },
  { icon: '📡', label: 'Dependencia técnica', color: '#0066ff' },
  { icon: '📊', label: 'Grandes volúmenes de datos', color: '#00d4ff' },
  { icon: '⏱️', label: 'Respuesta más lenta', color: '#ff6b6b' },
  { icon: '🖥️', label: 'Menos equipos distribuidos', color: '#0066ff' },
  { icon: '🔒', label: 'Control centralizado', color: '#7b2fff' },
];

const NetworkDiagram = () => (
  <svg viewBox="0 0 400 300" fill="none" className="w-full h-full">
    <defs>
      <filter id="glowC">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <radialGradient id="serverGrad">
        <stop offset="0%" stopColor="rgba(0,212,255,0.3)" />
        <stop offset="100%" stopColor="rgba(0,100,200,0.1)" />
      </radialGradient>
    </defs>

    {/* Central server glow ring */}
    <motion.circle cx="200" cy="150" r="55" fill="none" stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.3"
      animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 3, repeat: Infinity }} />
    <motion.circle cx="200" cy="150" r="70" fill="none" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.15"
      animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
      transition={{ duration: 4, repeat: Infinity, delay: 0.5 }} />

    {/* Main server */}
    <rect x="168" y="115" width="64" height="70" rx="6" fill="url(#serverGrad)" stroke="#00d4ff" strokeWidth="2" filter="url(#glowC)" />
    {[0,1,2].map(i => (
      <g key={i}>
        <rect x="176" y={124 + i * 16} width="48" height="10" rx="2" fill="rgba(0,20,40,0.8)" stroke="rgba(0,212,255,0.3)" strokeWidth="0.5" />
        <motion.circle cx="182" cy={129 + i * 16} r="2.5" fill={i === 0 ? '#00ff88' : '#00d4ff'} filter="url(#glowC)"
          animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5 + i * 0.5, repeat: Infinity, delay: i * 0.2 }} />
        <motion.circle cx="190" cy={129 + i * 16} r="2" fill="#00d4ff"
          animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
      </g>
    ))}
    {/* TOP label */}
    <text x="200" y="112" textAnchor="middle" fill="#00d4ff" fontSize="9" fontFamily="monospace">NÚCLEO CENTRAL</text>

    {/* Node positions: top, top-right, right, bottom-right, bottom, bottom-left, left, top-left */}
    {[
      { x: 200, y: 40, label: 'Nodo 1' },
      { x: 310, y: 70, label: 'Nodo 2' },
      { x: 350, y: 150, label: 'Nodo 3' },
      { x: 310, y: 230, label: 'Nodo 4' },
      { x: 200, y: 260, label: 'Nodo 5' },
      { x: 90, y: 230, label: 'Nodo 6' },
      { x: 50, y: 150, label: 'Nodo 7' },
      { x: 90, y: 70, label: 'Nodo 8' },
    ].map((node, i) => {
      // Find the edge point on the central rect closest to node
      const cx = 200, cy = 150;
      const dx = node.x - cx;
      const dy = node.y - cy;
      const angle = Math.atan2(dy, dx);
      const ex = cx + Math.cos(angle) * 35;
      const ey = cy + Math.sin(angle) * 38;

      return (
        <g key={i}>
          <motion.line
            x1={ex} y1={ey} x2={node.x} y2={node.y}
            stroke="#00d4ff" strokeWidth="1.5" strokeOpacity="0.5"
            strokeDasharray="6 4"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: i * 0.15 }}
          />
          {/* Data packet */}
          <motion.circle r="3" fill="#00d4ff" filter="url(#glowC)"
            animate={{ cx: [ex, node.x, ex], cy: [ey, node.y, ey] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.25, ease: 'easeInOut' }}
          />
          <circle cx={node.x} cy={node.y} r="14" fill="rgba(0,80,160,0.2)" stroke="rgba(0,212,255,0.4)" strokeWidth="1.5" />
          <circle cx={node.x} cy={node.y} r="6" fill="rgba(0,150,255,0.3)" stroke="#00d4ff" strokeWidth="1" />
          <motion.circle cx={node.x} cy={node.y} r="3" fill="#00d4ff"
            animate={{ scale: [0.8, 1.2, 0.8] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }} />
        </g>
      );
    })}
  </svg>
);

export default function Slide04Centralized() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,212,255,0.06)_0%,transparent_70%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.05)} className="mb-2">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">04 / Tipos › Centralizados</span>
      </motion.div>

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
        Centros Centralizados
      </motion.h2>

      <div className="flex flex-col lg:flex-row gap-6 max-w-5xl w-full items-center">
        {/* Diagram */}
        <motion.div
          {...fadeUp(0.2)}
          className="w-full lg:w-1/2 h-56 lg:h-72"
        >
          <NetworkDiagram />
        </motion.div>

        {/* Features grid */}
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

      {/* Info bar */}
      <motion.div
        {...fadeUp(0.8)}
        className="mt-4 max-w-5xl w-full glass rounded-xl px-5 py-3 border border-cyan-400/15 flex items-center gap-3"
      >
        <div className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" style={{ boxShadow: '0 0 8px #00d4ff' }} />
        <p className="text-gray-300 text-sm">
          En un centro centralizado, <span className="text-cyan-400 font-semibold">un único servidor principal</span> administra y procesa toda la información, siendo el punto neurálgico de la organización.
        </p>
      </motion.div>
    </div>
  );
}
