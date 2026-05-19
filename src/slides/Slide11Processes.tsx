import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

const timeline = [
  {
    number: '01',
    title: 'Planeación Operativa',
    icon: '🎯',
    color: '#00d4ff',
    items: ['Objetivos estratégicos', 'Estrategias de TI', 'Asignación de recursos', 'Planes de contingencia'],
    delay: 0.1,
  },
  {
    number: '02',
    title: 'Documentación',
    icon: '📋',
    color: '#0066ff',
    items: ['Inventarios de equipos', 'Registro de incidentes', 'Mapeo de procesos', 'Manuales técnicos'],
    delay: 0.22,
  },
  {
    number: '03',
    title: 'Comité Gestor',
    icon: '👥',
    color: '#7b2fff',
    items: ['Toma de decisiones', 'Evaluación de proyectos', 'Gobierno de TI', 'Comité directivo'],
    delay: 0.34,
  },
  {
    number: '04',
    title: 'Control de Calidad',
    icon: '✅',
    color: '#00ff88',
    items: ['Monitoreo continuo', 'KPIs y métricas', 'ISO 27001', 'Auditorías internas'],
    delay: 0.46,
  },
];

export default function Slide11Processes() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-6 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,150,255,0.07)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.02)} className="mb-2">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">11 / Procesos y Gestión</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.06)}
        className="text-2xl md:text-3xl font-black text-center mb-6"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Procesos y Gestión
      </motion.h2>

      {/* Timeline */}
      <div className="relative w-full max-w-5xl">
        {/* Horizontal connector */}
        <div className="hidden md:block absolute top-16 left-0 right-0 h-px">
          <motion.div
            className="h-full"
            style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(0,212,255,0.3) 20%, rgba(0,212,255,0.3) 80%, transparent 95%)' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          />
          {/* Moving data packet */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400"
            style={{ boxShadow: '0 0 12px #00d4ff' }}
            animate={{ left: ['5%', '95%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: 1 }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {timeline.map((step, i) => (
            <motion.div key={step.number} {...fadeUp(step.delay)}>
              {/* Number badge */}
              <div className="flex justify-center mb-3">
                <motion.div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-black relative"
                  style={{
                    border: `2px solid ${step.color}`,
                    background: `rgba(${step.color === '#00d4ff' ? '0,212,255' : step.color === '#0066ff' ? '0,100,255' : step.color === '#7b2fff' ? '123,47,255' : '0,255,136'}, 0.12)`,
                    boxShadow: `0 0 20px ${step.color}30`,
                    fontFamily: 'Orbitron, monospace',
                  }}
                  animate={{ boxShadow: [`0 0 15px ${step.color}20`, `0 0 30px ${step.color}50`, `0 0 15px ${step.color}20`] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  {step.icon}
                  <div
                    className="absolute -bottom-px left-1/2 -translate-x-1/2 w-px h-3"
                    style={{ background: step.color, opacity: 0.5 }}
                  />
                </motion.div>
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass rounded-2xl p-4 border relative overflow-hidden"
                style={{ borderColor: `${step.color}30`, background: `rgba(${step.color === '#00d4ff' ? '0,212,255' : step.color === '#0066ff' ? '0,100,255' : step.color === '#7b2fff' ? '123,47,255' : '0,255,136'}, 0.05)` }}
              >
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${step.color}, transparent)` }} />
                
                <div className="font-mono text-xs mb-1" style={{ color: `${step.color}99` }}>{step.number}</div>
                <h3 className="text-white font-bold text-sm mb-3" style={{ fontFamily: 'Orbitron, monospace' }}>{step.title}</h3>
                
                <div className="space-y-1.5">
                  {step.items.map((item, j) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: step.delay + 0.1 + j * 0.05 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: step.color, boxShadow: `0 0 4px ${step.color}` }} />
                      <span className="text-gray-300 text-xs">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="absolute bottom-0 right-0 w-12 h-12 opacity-10"
                  style={{ background: `radial-gradient(circle at 100% 100%, ${step.color}, transparent)` }} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ISO Badge */}
      <motion.div
        {...fadeUp(0.65)}
        className="mt-5 flex items-center gap-3 glass rounded-xl px-5 py-2.5 border border-green-400/20"
      >
        <div className="w-8 h-8 rounded-lg bg-green-400/10 border border-green-400/30 flex items-center justify-center text-sm">🛡️</div>
        <div>
          <p className="text-white font-semibold text-sm">ISO 27001 — Seguridad de la Información</p>
          <p className="text-gray-400 text-xs">Estándar internacional para la gestión de la seguridad de datos</p>
        </div>
        <motion.div className="w-2 h-2 rounded-full bg-green-400 ml-auto"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} />
      </motion.div>
    </div>
  );
}
