import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  total: number;
  onGoTo: (index: number) => void;
}

const slideLabels = [
  'Portada',
  '¿Qué es?',
  'Tipos',
  'Centralizados',
  'Descentralizados',
  'Mixtos',
  'Clasificación',
  'Por Actividad',
  'Organigrama',
  'Infraestructura',
  'Procesos',
  'Conclusiones',
];

export default function ProgressBar({ current, total, onGoTo }: ProgressBarProps) {
  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="relative group flex items-center justify-end">
          {/* Tooltip */}
          <div className="absolute right-7 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="glass rounded-lg px-2.5 py-1 border border-cyan-400/20 whitespace-nowrap">
              <span className="text-cyan-400 text-xs font-mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-gray-300 text-xs ml-1.5">{slideLabels[i]}</span>
            </div>
          </div>

          {/* Dot */}
          <motion.button
            onClick={() => onGoTo(i)}
            className="relative flex items-center justify-center cursor-pointer"
            whileHover={{ scale: 1.5 }}
            style={{ width: 16, height: 16 }}
          >
            {i === current ? (
              <>
                <motion.div
                  className="absolute w-full h-full rounded-full border border-cyan-400"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <div
                  className="w-3 h-3 rounded-full bg-cyan-400"
                  style={{ boxShadow: '0 0 10px #00d4ff' }}
                />
              </>
            ) : (
              <div
                className={`rounded-full transition-all duration-300 ${
                  i < current
                    ? 'w-2 h-2 bg-cyan-600'
                    : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            )}
          </motion.button>
        </div>
      ))}
    </div>
  );
}
