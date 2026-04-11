import { motion } from 'framer-motion';
import React, { useState } from 'react';

interface RoundEndScreenProps {
  categoryName: string;
  word: string;
  starterPlayerNumber: number;
  onNewRound: () => void;
  onChangeCategory: () => void;
  onHome: () => void;
}

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotate: number;
}

const CONFETTI_COLORS = ['#ff006e', '#00d9ff', '#b900ff', '#39ff14', '#ffff00', '#ff6b35', '#00ffcc'];

function generateConfetti(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 6 + Math.random() * 8,
    delay: Math.random() * 1.5,
    duration: 2.5 + Math.random() * 2,
    rotate: Math.random() * 360,
  }));
}

const RoundEndScreen: React.FC<RoundEndScreenProps> = ({
  categoryName,
  word,
  starterPlayerNumber,
  onNewRound,
  onChangeCategory,
  onHome,
}) => {
  const [showWord, setShowWord] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'category' | 'home' | null>(null);
  const [confetti] = useState(() => generateConfetti(40));

  const handleConfirm = () => {
    if (confirmAction === 'category') onChangeCategory();
    if (confirmAction === 'home') onHome();
    setConfirmAction(null);
  };

  return (
    <div className="space-bg min-h-screen flex items-center justify-center p-4 overflow-hidden">
      {/* Confetti */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {confetti.map((piece) => (
          <motion.div
            key={piece.id}
            style={{
              position: 'absolute',
              left: `${piece.x}%`,
              top: '-20px',
              width: piece.size,
              height: piece.size,
              backgroundColor: piece.color,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              boxShadow: `0 0 6px ${piece.color}`,
            }}
            initial={{ y: -20, rotate: piece.rotate, opacity: 1 }}
            animate={{
              y: typeof window !== 'undefined' ? window.innerHeight + 40 : 900,
              rotate: piece.rotate + 360 * (Math.random() > 0.5 ? 1 : -1) * 3,
              opacity: [1, 1, 0.8, 0],
              x: [0, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 80],
            }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              ease: 'easeIn',
              repeat: Infinity,
              repeatDelay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        className="w-full max-w-md space-y-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Celebration */}
        <motion.div
          className="text-center"
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-5xl sm:text-6xl md:text-7xl mb-3 sm:mb-4">🎉</p>
          <h1 className="title-glow text-2xl sm:text-3xl md:text-4xl mb-2">¡Ronda Completa!</h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70">Todos los roles fueron asignados</p>
        </motion.div>

        {/* Word reveal - HIDDEN until requested */}
        <motion.div
          className="card-glow-cyan text-center py-6 sm:py-8 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-xs sm:text-sm text-neon-cyan mb-4">¿Quieren saber cuál era la palabra?</p>
          <motion.button
            onClick={() => setShowWord(true)}
            className="btn-neon btn-neon-yellow w-full py-3 sm:py-4 text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            👀 Ver Palabra
          </motion.button>
        </motion.div>

        {/* Starter player announcement */}
        <motion.div
          className="card-glow-pink text-center py-6 sm:py-8 px-4 border-2 border-neon-pink/50 rounded-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xs sm:text-sm text-neon-pink mb-2">🎯 QUIÉN EMPIEZA</p>

          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-pink/30 via-neon-purple/20 to-neon-cyan/20 blur-lg" />
            <motion.p
              className="relative text-4xl sm:text-5xl md:text-6xl font-display font-black text-transparent bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              JUGADOR {starterPlayerNumber}
            </motion.p>
          </div>

          <p className="text-xs sm:text-sm text-neon-pink/75 mt-3">¡Empieza diciendo tu palabra!</p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="space-y-2 sm:space-y-3 pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, staggerChildren: 0.1 }}
        >
          {/* New round */}
          <motion.button
            onClick={onNewRound}
            className="btn-neon btn-neon-green w-full py-3 sm:py-4 text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🔄 Nueva Ronda
          </motion.button>

          {/* Change category */}
          <motion.button
            onClick={() => setConfirmAction('category')}
            className="btn-neon btn-neon-cyan w-full py-3 sm:py-4 text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            📁 Cambiar Categoría
          </motion.button>

          {/* Home */}
          <motion.button
            onClick={() => setConfirmAction('home')}
            className="btn-neon btn-neon-purple w-full py-3 sm:py-4 text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🏠 Salir al Inicio
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center pt-4 text-white/50 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>Game by @LucioDelCorroRaffetto</p>
        </motion.div>
      </motion.div>

      {/* Word Reveal Modal */}
      {showWord && (
        <motion.div
          className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowWord(false)}
        >
          <motion.div
            className="card-glow-cyan max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center py-8 px-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mb-4"
              >
                <p className="text-4xl sm:text-5xl mb-4">🔤</p>
              </motion.div>

              <p className="text-xs sm:text-sm text-neon-cyan mb-3">LA PALABRA ERA:</p>
              <motion.p
                className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-transparent bg-gradient-to-r from-neon-yellow via-neon-pink to-neon-cyan bg-clip-text uppercase break-words mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {word}
              </motion.p>
              <p className="text-xs text-neon-cyan/70 font-semibold mb-6">{categoryName}</p>

              <motion.button
                onClick={() => setShowWord(false)}
                className="btn-neon btn-neon-cyan w-full py-3 sm:py-4 text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Volver
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Confirmation Modal */}
      {confirmAction && (
        <motion.div
          className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setConfirmAction(null)}
        >
          <motion.div
            className="card-glow max-w-sm w-full border-2 border-neon-purple/60 rounded-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="py-8 px-6 space-y-4">
              <p className="text-2xl sm:text-3xl text-center">⚠️</p>
              <p className="text-base sm:text-lg font-bold text-white text-center">
                {confirmAction === 'category' ? '¿Cambiar categoría?' : '¿Salir al inicio?'}
              </p>
              <p className="text-xs sm:text-sm text-white/60 text-center">
                Se perderá la configuración actual de la ronda.
              </p>
              <div className="flex flex-col gap-2 pt-2">
                <motion.button
                  onClick={handleConfirm}
                  className="btn-neon btn-neon-pink py-3 text-sm"
                  style={{ display: 'block', width: '100%' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Confirmar
                </motion.button>
                <motion.button
                  onClick={() => setConfirmAction(null)}
                  className="btn-neon btn-neon-purple py-3 text-sm"
                  style={{ display: 'block', width: '100%' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Cancelar
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default RoundEndScreen;
