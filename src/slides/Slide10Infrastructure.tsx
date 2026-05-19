import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const infra = [
  { icon: '🗄️', title: 'Sala de Servidores', desc: 'Racks especializados con refrigeración óptima.', color: '#00d4ff', delay: 0.1 },
  { icon: '⚡', title: 'UPS', desc: 'Fuentes de alimentación ininterrumpida.', color: '#ffaa00', delay: 0.15 },
  { icon: '🔋', title: 'Generadores', desc: 'Respaldo eléctrico ante cortes de energía.', color: '#ff6b6b', delay: 0.2 },
  { icon: '❄️', title: 'Aire Acondicionado', desc: 'Sistema HVAC especializado para equipos.', color: '#00ffea', delay: 0.25 },
  { icon: '📷', title: 'Cámaras CCTV', desc: 'Monitoreo 24/7 de instalaciones.', color: '#0066ff', delay: 0.3 },
  { icon: '🔐', title: 'Control Biométrico', desc: 'Acceso restringido por huella/iris.', color: '#7b2fff', delay: 0.35 },
  { icon: '💽', title: 'Almacenamiento', desc: 'SAN, NAS y sistemas RAID redundantes.', color: '#a855f7', delay: 0.4 },
  { icon: '🌡️', title: 'Monitoreo Ambiental', desc: 'Temperatura, humedad y presión.', color: '#00ff88', delay: 0.45 },
];

const DatacenterSVG = () => (
  <svg viewBox="0 0 480 200" fill="none" className="w-full h-full">
    <defs>
      <filter id="glowI">
        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(0,212,255,0.05)" />
        <stop offset="100%" stopColor="rgba(0,50,100,0.2)" />
      </linearGradient>
    </defs>

    {/* Room floor */}
    <rect x="10" y="160" width="460" height="30" rx="2" fill="url(#floorGrad)" stroke="rgba(0,212,255,0.1)" strokeWidth="1" />

    {/* Server racks */}
    {[30, 90, 150, 210, 270, 330, 390].map((x, idx) => (
      <g key={idx}>
        <rect x={x} y={60} width="45" height="100" rx="3"
          fill="rgba(0,20,50,0.8)" stroke="rgba(0,150,255,0.25)" strokeWidth="1" />
        {[0,1,2,3,4,5].map(j => (
          <g key={j}>
            <rect x={x + 4} y={66 + j * 14} width={37} height={10} rx="2"
              fill="rgba(0,40,80,0.8)" stroke="rgba(0,100,200,0.3)" strokeWidth="0.5" />
            <motion.circle cx={x + 9} cy={71 + j * 14} r="2.5"
              fill={j % 4 === 0 ? '#00ff88' : j % 4 === 1 ? '#00d4ff' : j % 4 === 2 ? '#ffaa00' : '#ff6b6b'}
              filter="url(#glowI)"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.2 + j * 0.25, repeat: Infinity, delay: idx * 0.1 + j * 0.08 }}
            />
            <motion.circle cx={x + 17} cy={71 + j * 14} r="1.5" fill="#00d4ff"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.12 + j * 0.1 }} />
          </g>
        ))}
        {/* Rack indicator bar top */}
        <motion.rect x={x} y={60} width={45} height="3" rx="1" fill="#00d4ff" filter="url(#glowI)"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.2 }} />
      </g>
    ))}

    {/* Ceiling cable tray */}
    <rect x="10" y="50" width="460" height="8" fill="rgba(0,30,60,0.6)" stroke="rgba(0,212,255,0.08)" strokeWidth="1" />
    {[40, 90, 140, 190, 240, 290, 340, 390, 440].map(x => (
      <line key={`ct${x}`} x1={x} y1="50" x2={x} y2="58" stroke="rgba(0,212,255,0.25)" strokeWidth="1.5" />
    ))}
    <motion.rect x="10" y="48" width="460" height="1.5" fill="rgba(0,212,255,0.4)"
      animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity }} />

    {/* UPS units */}
    {[450, 460].map((x, i) => (
      <g key={`ups${i}`}>
        <rect x={x - 10} y={80 + i * 50} width={28} height={35} rx="3"
          fill="rgba(255,170,0,0.1)" stroke="#ffaa00" strokeWidth="1" />
        <motion.rect x={x - 6} y={86 + i * 50} width="20" height="6" rx="1" fill="rgba(255,170,0,0.4)"
          animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }} />
        <text x={x + 4} y={145 + i * 50} textAnchor="middle" fill="rgba(255,170,0,0.5)" fontSize="6" fontFamily="monospace">UPS</text>
      </g>
    ))}

    {/* Data flow lines on ceiling */}
    {[55, 115, 175, 235, 295, 355].map((x, i) => (
      <motion.line key={`df${i}`} x1={x} y1={55} x2={x} y2={63}
        stroke="#00d4ff" strokeWidth="2" strokeOpacity="0.4"
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }} />
    ))}

    {/* CCTV cameras */}
    {[50, 240, 430].map((x, i) => (
      <g key={`cam${i}`}>
        <rect x={x - 5} y={18} width={16} height={10} rx="2" fill="rgba(0,100,200,0.2)" stroke="#0066ff" strokeWidth="1" />
        <circle cx={x + 11} cy={23} r="3" fill="rgba(0,100,200,0.3)" stroke="#0066ff" strokeWidth="0.8" />
        <motion.circle cx={x + 11} cy={23} r="1.5" fill="#0066ff"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }} />
      </g>
    ))}

    {/* Floor data lines */}
    {[0,1,2].map(i => (
      <motion.line key={`fl${i}`} x1={60 + i * 160} y1="160" x2={60 + i * 160} y2="190"
        stroke="rgba(0,212,255,0.2)" strokeWidth="1" strokeDasharray="4 3"
        animate={{ strokeDashoffset: [0, 14] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear', delay: i * 0.3 }} />
    ))}
  </svg>
);

export default function Slide10Infrastructure() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,100,255,0.06)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.02)} className="mb-1">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">10 / Infraestructura Física</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.06)}
        className="text-2xl md:text-3xl font-black text-center mb-3"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Infraestructura Física
      </motion.h2>

      {/* Datacenter visual */}
      <motion.div {...fadeUp(0.1)} className="w-full max-w-4xl h-36 mb-4">
        <DatacenterSVG />
      </motion.div>

      {/* Component grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl w-full">
        {infra.map((item) => (
          <motion.div
            key={item.title}
            {...fadeUp(item.delay)}
            whileHover={{ scale: 1.05, y: -3 }}
            className="glass rounded-xl p-3 border border-white/5 relative overflow-hidden group flex items-start gap-2.5"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />
            <div className="text-xl flex-shrink-0 mt-0.5">{item.icon}</div>
            <div>
              <h4 className="text-white font-semibold text-xs mb-0.5">{item.title}</h4>
              <p className="text-gray-400 text-xs leading-tight">{item.desc}</p>
            </div>
            <motion.div
              className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: item.color }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: item.delay }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
