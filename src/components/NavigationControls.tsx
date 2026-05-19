import { motion } from 'framer-motion';

interface NavigationControlsProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function NavigationControls({ current, total, onPrev, onNext }: NavigationControlsProps) {
  const isFirst = current === 0;
  const isLast = current === total - 1;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
      {/* Prev button */}
      <motion.button
        onClick={onPrev}
        disabled={isFirst}
        whileHover={!isFirst ? { scale: 1.08 } : {}}
        whileTap={!isFirst ? { scale: 0.95 } : {}}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 text-sm font-semibold ${
          isFirst
            ? 'border-white/5 text-white/20 cursor-not-allowed'
            : 'glass border-cyan-400/30 text-cyan-400 hover:border-cyan-400/60 cursor-pointer'
        }`}
        style={!isFirst ? { boxShadow: '0 0 20px rgba(0,212,255,0.15)' } : {}}
      >
        <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2">
          <path d="M12 15l-5-5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Anterior
      </motion.button>

      {/* Slide counter */}
      <div className="glass rounded-full px-4 py-2 border border-white/10 flex items-center gap-2">
        <span className="text-cyan-400 font-mono text-sm font-bold">{String(current + 1).padStart(2, '0')}</span>
        <div className="w-px h-4 bg-white/20" />
        <span className="text-white/40 font-mono text-sm">{String(total).padStart(2, '0')}</span>
      </div>

      {/* Next button */}
      <motion.button
        onClick={onNext}
        disabled={isLast}
        whileHover={!isLast ? { scale: 1.08 } : {}}
        whileTap={!isLast ? { scale: 0.95 } : {}}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 text-sm font-semibold ${
          isLast
            ? 'border-white/5 text-white/20 cursor-not-allowed'
            : 'border-cyan-400/30 text-white cursor-pointer'
        }`}
        style={!isLast ? {
          background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,100,255,0.15))',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 0 25px rgba(0,212,255,0.2)',
        } : {}}
      >
        Siguiente
        <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2">
          <path d="M8 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.button>
    </div>
  );
}
