import { motion, AnimatePresence } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import { vibrate } from '../utils/haptics';

interface GameInProgressProps {
  starterPlayerNumber: number;
  categoryName: string;
  playerCount: number;
  impostorCount: number;
  onEndRound: () => void;
}

const INITIAL_TIME = 3 * 60; // 3 minutes

const GameInProgressScreen: React.FC<GameInProgressProps> = ({
  starterPlayerNumber,
  categoryName,
  playerCount,
  impostorCount,
  onEndRound,
}) => {
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [isRunning, setIsRunning] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const alerted30 = useRef(false);
  const alerted10 = useRef(false);
  const alertedExpired = useRef(false);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning, timeLeft]);

  // Haptic alerts
  useEffect(() => {
    if (timeLeft === 30 && !alerted30.current) {
      vibrate([80, 40, 80]);
      alerted30.current = true;
    }
    if (timeLeft === 10 && !alerted10.current) {
      vibrate([150, 60, 150, 60, 150]);
      alerted10.current = true;
    }
    if (timeLeft === 0 && !alertedExpired.current) {
      vibrate([300, 100, 300, 100, 300]);
      alertedExpired.current = true;
    }
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = timeLeft / INITIAL_TIME;

  const isWarning = timeLeft <= 30 && timeLeft > 10;
  const isDanger = timeLeft <= 10;
  const isExpired = timeLeft === 0;

  const timerColor = isDanger
    ? 'text-red-400'
    : isWarning
    ? 'text-neon-yellow'
    : 'text-neon-cyan';

  const glowColor = isDanger
    ? 'rgba(255, 50, 50, 1)'
    : isWarning
    ? 'rgba(255, 230, 0, 0.9)'
    : 'rgba(0, 217, 255, 0.7)';

  // SVG circle timer
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const strokeColor = isDanger ? '#ef4444' : isWarning ? '#ffff00' : '#00d9ff';

  return (
    <div className="space-bg min-h-screen flex flex-col items-center justify-center p-4 gap-6 sm:gap-8">
      {/* Category */}
      <motion.p
        className="text-xs sm:text-sm text-white/40 tracking-widest uppercase font-display text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {categoryName} • {playerCount} jugadores • {impostorCount}{' '}
        {impostorCount === 1 ? 'impostor' : 'impostores'}
      </motion.p>

      {/* Starter player */}
      <motion.div
        className="card-glow text-center py-4 sm:py-6 px-6 sm:px-10 w-full max-w-sm"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
      >
        <p className="text-xs text-neon-pink/60 mb-1 tracking-widest font-display uppercase">
          🎯 Empieza hablando
        </p>
        <motion.p
          className="text-3xl sm:text-4xl font-display font-black text-transparent bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          JUGADOR {starterPlayerNumber}
        </motion.p>
      </motion.div>

      {/* Circular Timer */}
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 220,
            height: 220,
            boxShadow: `0 0 40px ${glowColor}, 0 0 80px ${glowColor}40`,
          }}
          animate={
            isDanger
              ? { boxShadow: [`0 0 40px ${glowColor}, 0 0 80px ${glowColor}40`, `0 0 70px ${glowColor}, 0 0 120px ${glowColor}60`, `0 0 40px ${glowColor}, 0 0 80px ${glowColor}40`] }
              : {}
          }
          transition={{ duration: 0.8, repeat: Infinity }}
        />

        {/* SVG Circle */}
        <svg width="220" height="220" className="rotate-[-90deg]">
          {/* Track */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="8"
          />
          {/* Progress */}
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ filter: `drop-shadow(0 0 8px ${strokeColor})` }}
            animate={isDanger ? { opacity: [1, 0.5, 1] } : {}}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </svg>

        {/* Center time display */}
        <div className="absolute flex flex-col items-center justify-center">
          <motion.span
            className={`text-5xl sm:text-6xl font-display font-black tabular-nums transition-colors duration-500 ${timerColor}`}
            animate={
              isDanger
                ? {
                    scale: [1, 1.06, 1],
                    textShadow: [
                      `0 0 20px ${glowColor}`,
                      `0 0 50px ${glowColor}`,
                      `0 0 20px ${glowColor}`,
                    ],
                  }
                : {}
            }
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </motion.span>
          {isExpired && (
            <motion.p
              className="text-xs text-red-400 font-bold mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ¡TIEMPO!
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        className="flex gap-3 w-full max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {/* Pause/Resume */}
        <motion.button
          onClick={() => setIsRunning((r) => !r)}
          className="btn-neon btn-neon-purple flex-1 py-4 text-sm sm:text-base"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isRunning ? '⏸ Pausar' : '▶ Reanudar'}
        </motion.button>

        {/* End round */}
        <motion.button
          onClick={() => setShowConfirm(true)}
          className="btn-neon btn-neon-green flex-1 py-4 text-sm sm:text-base"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={
            isExpired
              ? {
                  boxShadow: [
                    '0 0 20px rgba(57, 255, 20, 0.5)',
                    '0 0 50px rgba(57, 255, 20, 1)',
                    '0 0 20px rgba(57, 255, 20, 0.5)',
                  ],
                }
              : {}
          }
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          🏁 Terminar Ronda
        </motion.button>
      </motion.div>

      {/* Expired message */}
      <AnimatePresence>
        {isExpired && (
          <motion.p
            className="text-center text-white/60 text-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ¡El tiempo terminó! Presiona "Votar" para continuar.
          </motion.p>
        )}
      </AnimatePresence>

      {/* Confirm Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowConfirm(false)}
          >
            <motion.div
              className="card-glow-cyan max-w-sm w-full rounded-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="py-8 px-6 space-y-4 text-center">
                <p className="text-3xl">🗳️</p>
                <p className="text-lg font-bold text-white">¿Terminar la ronda?</p>
                <p className="text-sm text-white/60">Se pasará a la pantalla de fin de ronda.</p>
                <div className="flex flex-col gap-2 pt-2">
                  <motion.button
                    onClick={onEndRound}
                    className="btn-neon btn-neon-green py-3 text-sm w-full"
                    whileTap={{ scale: 0.95 }}
                  >
                    Sí, terminar
                  </motion.button>
                  <motion.button
                    onClick={() => setShowConfirm(false)}
                    className="btn-neon btn-neon-purple py-3 text-sm w-full"
                    whileTap={{ scale: 0.95 }}
                  >
                    Seguir discutiendo
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameInProgressScreen;
