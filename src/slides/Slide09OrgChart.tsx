import { motion } from 'framer-motion';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
});

interface OrgNode {
  label: string;
  icon: string;
  color: string;
  delay: number;
}

const topNode: OrgNode = {
  label: 'Jefe de Departamento',
  icon: '👤',
  color: '#00d4ff',
  delay: 0.1,
};

const childNodes: OrgNode[] = [
  { label: 'Programación\ny Desarrollo', icon: '💻', color: '#0066ff', delay: 0.25 },
  { label: 'Servicios de\nCómputo', icon: '🖥️', color: '#00d4ff', delay: 0.3 },
  { label: 'Redes y\nTelecomunicaciones', icon: '📡', color: '#00ff88', delay: 0.35 },
  { label: 'Admin. de\nServidores', icon: '🗄️', color: '#ffaa00', delay: 0.4 },
  { label: 'Soporte\nTécnico', icon: '🔧', color: '#ff6b6b', delay: 0.45 },
  { label: 'Bases de\nDatos', icon: '🗃️', color: '#7b2fff', delay: 0.5 },
  { label: 'Sistemas de\nInformación', icon: '📊', color: '#a855f7', delay: 0.55 },
  { label: 'Laboratorio\nde Cómputo', icon: '🔬', color: '#00ffea', delay: 0.6 },
];

function OrgNodeCard({ node, small = false }: { node: OrgNode; small?: boolean }) {
  return (
    <motion.div
      {...fadeUp(node.delay)}
      whileHover={{ scale: 1.06, y: -3 }}
      className={`glass rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden transition-all duration-200 ${small ? 'p-2.5' : 'px-5 py-3'}`}
      style={{
        borderColor: `${node.color}40`,
        background: `rgba(${hexToRgb(node.color)}, 0.06)`,
        boxShadow: `0 0 20px ${node.color}15`,
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${node.color}, transparent)` }} />
      <div className={small ? 'text-xl mb-1' : 'text-2xl mb-1.5'}>{node.icon}</div>
      <p
        className={`text-white font-semibold leading-tight whitespace-pre-line ${small ? 'text-xs' : 'text-xs'}`}
        style={{ color: 'white' }}
      >
        {node.label}
      </p>
      <motion.div
        className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full"
        style={{ background: node.color }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: node.delay }}
      />
    </motion.div>
  );
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}

export default function Slide09OrgChart() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-4 py-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,100,255,0.07)_0%,transparent_60%)]" />
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div {...fadeUp(0.02)} className="mb-2">
        <span className="text-cyan-400/60 text-xs font-mono tracking-[0.3em] uppercase">09 / Estructura Organizacional</span>
      </motion.div>

      <motion.h2
        {...fadeUp(0.06)}
        className="text-2xl md:text-3xl font-black text-center mb-4"
        style={{
          fontFamily: 'Orbitron, monospace',
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 60%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Estructura Organizacional
      </motion.h2>

      {/* Org chart */}
      <div className="w-full max-w-5xl">
        {/* Top node */}
        <div className="flex justify-center mb-3">
          <div className="w-52">
            <OrgNodeCard node={topNode} />
          </div>
        </div>

        {/* Connector from top to row */}
        <motion.div
          {...fadeUp(0.15)}
          className="flex justify-center mb-0"
        >
          <div className="w-px h-5 bg-gradient-to-b from-cyan-400 to-cyan-400/30" />
        </motion.div>

        {/* Horizontal connector bar */}
        <motion.div
          {...fadeUp(0.18)}
          className="flex justify-center mb-0"
        >
          <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        </motion.div>

        {/* Vertical lines to children */}
        <motion.div {...fadeUp(0.2)} className="flex justify-between max-w-4xl mx-auto mb-0">
          {childNodes.map((_, i) => (
            <div key={i} className="flex-1 flex justify-center">
              <div className="w-px h-4 bg-gradient-to-b from-cyan-400/40 to-cyan-400/20" />
            </div>
          ))}
        </motion.div>

        {/* Child nodes */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 max-w-4xl mx-auto">
          {childNodes.map((node) => (
            <OrgNodeCard key={node.label} node={node} small />
          ))}
        </div>
      </div>

      {/* Legend */}
      <motion.div {...fadeUp(0.7)} className="mt-4 flex flex-wrap gap-3 justify-center">
        {[
          { color: '#00d4ff', label: 'Dirección' },
          { color: '#0066ff', label: 'Desarrollo' },
          { color: '#00ff88', label: 'Redes' },
          { color: '#7b2fff', label: 'Datos' },
          { color: '#ff6b6b', label: 'Soporte' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-1.5 text-xs text-gray-400">
            <div className="w-2 h-2 rounded-full" style={{ background: item.color, boxShadow: `0 0 5px ${item.color}` }} />
            {item.label}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
