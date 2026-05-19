import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 60, filter: 'blur(20px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay, duration: 0.9, ease: 'easeOut' as const } },
});

const DataCenterSVG = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <defs>
      <linearGradient id="rackGrad1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a3a5c" />
        <stop offset="100%" stopColor="#0a1a2e" />
      </linearGradient>
      <linearGradient id="glowLine1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="transparent" />
        <stop offset="50%" stopColor="#00d4ff" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
      <filter id="glow1">
        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>

    {[0,1,2,3,4,5,6,7,8].map(i => (
      <line key={`hg${i}`} x1="0" y1={200 + i * 15} x2="500" y2={200 + i * 15} stroke="rgba(0,212,255,0.05)" strokeWidth="1" />
    ))}
    {[0,1,2,3,4,5,6,7,8,9,10].map(i => (
      <line key={`vg${i}`} x1={i * 50} y1="150" x2={i * 50} y2="320" stroke="rgba(0,212,255,0.05)" strokeWidth="1" />
    ))}

    {[40, 120, 200, 280, 360, 440].map((x, idx) => (
      <g key={`rack${idx}`}>
        <rect x={x} y={80} width={50} height={150} rx="3" fill="url(#rackGrad1)" stroke="rgba(0,150,255,0.3)" strokeWidth="1" />
        {[0,1,2,3,4,5,6].map(j => (
          <g key={`unit${j}`}>
            <rect x={x + 4} y={88 + j * 18} width={42} height={12} rx="2" fill="rgba(0,20,40,0.8)" stroke="rgba(0,212,255,0.2)" strokeWidth="0.5" />
            <motion.circle
              cx={x + 10} cy={94 + j * 18} r={2}
              fill={j % 3 === 0 ? '#00ff88' : j % 3 === 1 ? '#00d4ff' : '#ffaa00'}
              filter="url(#glow1)"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5 + j * 0.3, repeat: Infinity, delay: idx * 0.2 + j * 0.1 }}
            />
            <motion.circle
              cx={x + 18} cy={94 + j * 18} r={1.5}
              fill="#00d4ff"
              filter="url(#glow1)"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2 + j * 0.2, repeat: Infinity, delay: idx * 0.15 }}
            />
          </g>
        ))}
        <motion.rect
          x={x} y={80} width={50} height={3} rx="1"
          fill="#00d4ff"
          filter="url(#glow1)"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
        />
      </g>
    ))}

    {[130, 210, 290, 370].map((x, i) => (
      <motion.line
        key={`flow${i}`}
        x1={x} y1="150" x2={x} y2="250"
        stroke="#00d4ff"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        strokeOpacity="0.5"
        filter="url(#glow1)"
        animate={{ strokeDashoffset: [0, -20] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear', delay: i * 0.25 }}
      />
    ))}

    <rect x={180} y={255} width={140} height={35} rx="6" fill="rgba(0,100,200,0.2)" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5" />
    <motion.rect x={180} y={255} width={140} height={35} rx="6" fill="none" stroke="#00d4ff" strokeWidth="1"
      animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
    {[0,1,2,3,4,5,6,7].map(i => (
      <motion.circle key={`port${i}`} cx={196 + i * 16} cy={272} r={3}
        fill="#00d4ff" filter="url(#glow1)"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }} />
    ))}

    <rect x="0" y="70" width="500" height="8" fill="rgba(0,50,100,0.4)" stroke="rgba(0,212,255,0.1)" strokeWidth="1" />
    {[50,100,150,200,250,300,350,400,450].map(x => (
      <line key={`ct${x}`} x1={x} y1="70" x2={x} y2="78" stroke="rgba(0,212,255,0.3)" strokeWidth="2" />
    ))}
    <motion.rect x="0" y="68" width="500" height="2" fill="url(#glowLine1)"
      animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 3, repeat: Infinity }} />
  </svg>
);

export default function Slide01Cover() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,100,255,0.18)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,212,255,0.1)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(123,47,255,0.1)_0%,transparent_50%)]" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-64 opacity-25"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 0.25, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <DataCenterSVG />
      </motion.div>

      {/* Corner brackets */}
      <div className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-cyan-400/40 rounded-tl" />
      <div className="absolute top-6 right-6 w-10 h-10 border-t-2 border-r-2 border-cyan-400/40 rounded-tr" />
      <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-cyan-400/40 rounded-bl" />
      <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-cyan-400/40 rounded-br" />

      {/* Asignatura badge */}
      <motion.div {...fadeUp(0.1)} className="mb-6 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 backdrop-blur-sm">
        <span className="text-cyan-400 text-xs font-semibold tracking-[0.3em] uppercase" style={{ fontFamily: 'Orbitron, monospace' }}>
          Sistemas de Información
        </span>
      </motion.div>

      {/* Main title */}
      <motion.h1
        {...fadeUp(0.3)}
        className="text-center font-black text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight px-4"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 40%, #0066ff 70%, #7b2fff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.4))',
        }}
      >
        Organización y Estructura<br />
        <span className="text-3xl md:text-4xl lg:text-5xl">de un Centro de Cómputos</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p {...fadeUp(0.5)} className="text-cyan-300/80 text-lg md:text-xl text-center mb-8 font-light tracking-wide px-4">
        Tipos y Clasificación de los Centros de Cómputo
      </motion.p>

      {/* Separator */}
      <motion.div
        {...fadeUp(0.65)}
        className="w-64 h-px mb-8"
        style={{ background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)' }}
      />

      {/* Team members */}
      <motion.div {...fadeUp(0.8)} className="flex flex-col sm:flex-row gap-4 items-center">
        {[
          { name: 'Elvis Trinidad', id: '20220716' },
          { name: 'Adrian Montero', id: '20220739' },
        ].map((member) => (
          <div key={member.id} className="glass rounded-xl px-6 py-3 flex items-center gap-3 border border-cyan-400/20">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
              {member.name[0]}
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{member.name}</p>
              <p className="text-cyan-400/70 text-xs font-mono">{member.id}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-10 w-48 h-48 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7b2fff, transparent)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      />
    </div>
  );
}
