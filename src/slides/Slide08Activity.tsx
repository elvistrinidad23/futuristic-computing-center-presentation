import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const activities = [
  {
    title: 'Comercial',
    color: '#00d4ff',
    border: 'border-cyan-400/30',
    gradient: 'from-cyan-500/15 to-blue-600/15',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <rect x="8" y="20" width="48" height="36" rx="4" stroke="#00d4ff" strokeWidth="2" fill="rgba(0,212,255,0.08)" />
        <rect x="20" y="8" width="24" height="16" rx="2" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,0.05)" />
        <line x1="32" y1="8" x2="32" y2="24" stroke="#00d4ff" strokeWidth="1.5" />
        <rect x="16" y="36" width="12" height="20" rx="2" fill="rgba(0,212,255,0.2)" stroke="#00d4ff" strokeWidth="1" />
        <rect x="36" y="36" width="12" height="20" rx="2" fill="rgba(0,212,255,0.2)" stroke="#00d4ff" strokeWidth="1" />
        <motion.rect x="8" y="20" width="48" height="3" rx="1" fill="#00d4ff"
          animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} />
      </svg>
    ),
    examples: [
      { icon: '🏦', name: 'Bancos', desc: 'Sistemas de transacciones y cuentas' },
      { icon: '🛒', name: 'Supermercados', desc: 'Inventario y facturación' },
      { icon: '🏪', name: 'Tiendas Retail', desc: 'Punto de venta y logística' },
    ],
  },
  {
    title: 'Servicios',
    color: '#0066ff',
    border: 'border-blue-400/30',
    gradient: 'from-blue-500/15 to-indigo-600/15',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <circle cx="32" cy="32" r="20" stroke="#0066ff" strokeWidth="2" fill="rgba(0,100,255,0.08)" />
        <motion.circle cx="32" cy="32" r="25" stroke="#0066ff" strokeWidth="0.8" fill="none" strokeDasharray="6 3"
          animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '32px 32px' }} />
        <path d="M20 32 Q26 20 32 32 Q38 44 44 32" stroke="#0066ff" strokeWidth="2" fill="none" />
        <circle cx="32" cy="32" r="5" fill="#0066ff" />
        {[0,1,2,3].map(i => {
          const angle = (i * 90 * Math.PI) / 180;
          return <circle key={i} cx={32 + 20 * Math.cos(angle)} cy={32 + 20 * Math.sin(angle)} r="3" fill="#00d4ff" />;
        })}
      </svg>
    ),
    examples: [
      { icon: '📱', name: 'Empresas Telefónicas', desc: 'Gestión de redes y usuarios' },
      { icon: '🌐', name: 'Proveedores de Internet', desc: 'Infraestructura de conectividad' },
      { icon: '📡', name: 'Telecomunicaciones', desc: 'Sistemas de transmisión de datos' },
    ],
  },
  {
    title: 'Producción',
    color: '#7b2fff',
    border: 'border-purple-400/30',
    gradient: 'from-purple-500/15 to-violet-600/15',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14">
        <rect x="8" y="30" width="20" height="26" rx="2" stroke="#7b2fff" strokeWidth="2" fill="rgba(123,47,255,0.08)" />
        <rect x="22" y="22" width="20" height="34" rx="2" stroke="#a855f7" strokeWidth="2" fill="rgba(168,85,247,0.08)" />
        <rect x="36" y="14" width="20" height="42" rx="2" stroke="#7b2fff" strokeWidth="2" fill="rgba(123,47,255,0.08)" />
        <motion.rect x="8" y="30" width="48" height="3" rx="1" fill="#7b2fff"
          animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.5, repeat: Infinity }} />
        <line x1="8" y1="56" x2="56" y2="56" stroke="rgba(123,47,255,0.4)" strokeWidth="1.5" />
      </svg>
    ),
    examples: [
      { icon: '🏥', name: 'Hospitales', desc: 'Historial médico y diagnósticos' },
      { icon: '🎓', name: 'Universidades', desc: 'Gestión académica y research' },
      { icon: '🏭', name: 'Fábricas', desc: 'Control de producción y automatización' },
    ],
  },
];

export default function Slide08Activity() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,100,255,0.06)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.05)} className="mb-2">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">08 / Clasificación por Actividad</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.1)}
        className="text-2xl md:text-3xl font-black text-center mb-6"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Clasificación por Actividad
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl w-full">
        {activities.map((act, i) => (
          <motion.div
            key={act.title}
            {...fadeUp(0.2 + i * 0.12)}
            whileHover={{ scale: 1.03, y: -5 }}
            className={`glass rounded-2xl border ${act.border} p-5 bg-gradient-to-br ${act.gradient} relative overflow-hidden group`}
          >
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${act.color}, transparent)` }} />

            {/* Icon + Title */}
            <div className="flex items-center gap-3 mb-4">
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                {act.icon}
              </motion.div>
              <div>
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Orbitron, monospace' }}>{act.title}</h3>
                <div className="text-xs font-mono mt-0.5" style={{ color: act.color }}>Sector {act.title}</div>
              </div>
            </div>

            {/* Examples */}
            <div className="space-y-2">
              {act.examples.map((ex, ei) => (
                <motion.div
                  key={ex.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.12 + ei * 0.06 }}
                  className="flex items-start gap-2 p-2.5 rounded-lg bg-white/3 hover:bg-white/6 transition-colors"
                >
                  <span className="text-lg flex-shrink-0">{ex.icon}</span>
                  <div>
                    <p className="text-white text-xs font-semibold">{ex.name}</p>
                    <p className="text-gray-400 text-xs leading-tight">{ex.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="absolute bottom-0 right-0 w-20 h-20 opacity-20 pointer-events-none"
              style={{ background: `radial-gradient(circle at 100% 100%, ${act.color}, transparent)` }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
