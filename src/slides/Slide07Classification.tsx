import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const categories = [
  {
    title: 'Por Actividad',
    color: '#00d4ff',
    border: 'border-cyan-400/30',
    bg: 'from-cyan-500/10 to-blue-600/10',
    items: [
      { icon: '🏦', label: 'Comercial', sub: 'Bancos, tiendas' },
      { icon: '📞', label: 'Servicios', sub: 'Telefonía, ISP' },
      { icon: '🏭', label: 'Producción', sub: 'Fábricas, hospitales' },
    ],
  },
  {
    title: 'Por Tamaño',
    color: '#0066ff',
    border: 'border-blue-400/30',
    bg: 'from-blue-500/10 to-indigo-600/10',
    items: [
      { icon: '🏢', label: 'Grande', sub: 'Múltiples datacenters' },
      { icon: '🏬', label: 'Mediano', sub: 'Servidores locales' },
      { icon: '💻', label: 'Pequeño', sub: 'Infraestructura básica' },
    ],
  },
  {
    title: 'Por Origen Financiero',
    color: '#7b2fff',
    border: 'border-purple-400/30',
    bg: 'from-purple-500/10 to-violet-600/10',
    items: [
      { icon: '🏛️', label: 'Público', sub: 'Estado, gobierno' },
      { icon: '🏗️', label: 'Privado', sub: 'Empresas privadas' },
    ],
  },
  {
    title: 'Por Propietarios',
    color: '#00ff88',
    border: 'border-green-400/30',
    bg: 'from-green-500/10 to-emerald-600/10',
    items: [
      { icon: '👤', label: 'Individual', sub: 'Un solo propietario' },
      { icon: '🤝', label: 'Sociedad', sub: 'Múltiples socios' },
    ],
  },
];

export default function Slide07Classification() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,100,255,0.07)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.05)} className="mb-2">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">07 / Clasificación General</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.1)}
        className="text-3xl md:text-4xl font-black text-center mb-2"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Clasificación de los Centros
      </motion.h2>
      <motion.p {...fadeUp(0.15)} className="text-gray-400 text-sm text-center mb-6">
        Los centros de cómputo se clasifican bajo cuatro dimensiones principales
      </motion.p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl w-full">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            {...fadeUp(0.2 + ci * 0.1)}
            whileHover={{ scale: 1.03, y: -5 }}
            className={`glass rounded-2xl border ${cat.border} p-4 bg-gradient-to-br ${cat.bg} relative overflow-hidden group`}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)` }} />
            
            {/* Category header */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full" style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }} />
              <h3 className="text-white font-bold text-xs">{cat.title}</h3>
            </div>

            {/* Items */}
            <div className="space-y-2">
              {cat.items.map((item, ii) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + ci * 0.1 + ii * 0.05 }}
                  className="flex items-center gap-2 p-2 rounded-lg bg-white/3 hover:bg-white/6 transition-colors"
                >
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <p className="text-white text-xs font-semibold">{item.label}</p>
                    <p className="text-gray-500 text-xs">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Corner decoration */}
            <div
              className="absolute bottom-0 right-0 w-16 h-16 opacity-20 pointer-events-none"
              style={{ background: `radial-gradient(circle at 100% 100%, ${cat.color}, transparent)` }}
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom info */}
      <motion.div
        {...fadeUp(0.7)}
        className="mt-5 flex items-center gap-3 text-gray-500 text-xs"
      >
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-cyan-400/30" />
        <span>Cada tipo responde a necesidades específicas de la organización</span>
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-cyan-400/30" />
      </motion.div>
    </div>
  );
}
