import { motion } from 'framer-motion';
import React, { useState } from 'react';
import AmongUsCharacter from '../components/AmongUsCharacter';
import { wordFontSize } from '../utils/wordFontSize';

interface RoundEndScreenProps {
  categoryName: string;
  word: string;
  impostorNumbers: number[];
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
  impostorNumbers,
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
    <div className="space-bg screen flex justify-center overflow-hidden">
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
        className="w-full max-w-md flex flex-col"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
          <AmongUsCharacter color="#ff3b3b" size={130} variant="impostor" design="neon" />
          <h1 className="font-display font-black text-4xl sm:text-5xl leading-tight mt-4">
            ¿Quién mentía?
          </h1>
          <p className="text-[#c5cbe6] mt-2">Voten antes de revelar</p>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={() => setShowWord(true)} className="btn-neon btn-neon-pink w-full">
            Revelar impostor y palabra
          </button>
          <button onClick={onNewRound} className="btn-neon btn-ghost w-full">
            Nueva ronda
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => setConfirmAction('category')}
              className="flex-1 min-h-[48px] font-display font-semibold text-[#c5cbe6] hover:text-white"
            >
              Cambiar categoría
            </button>
            <button
              onClick={() => setConfirmAction('home')}
              className="flex-1 min-h-[48px] font-display font-semibold text-[#c5cbe6] hover:text-white"
            >
              Salir al inicio
            </button>
          </div>
          <p className="text-center text-xs text-[#9aa3c7]">Game by @LucioDelCorroRaffetto</p>
        </div>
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
            className="modal-card text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
            onClick={(e) => e.stopPropagation()}
          >
            <AmongUsCharacter color="#ff3b3b" size={90} variant="impostor" design="neon" />
            <p className="text-[#ffd0d0] mt-4">
              {impostorNumbers.length === 1 ? 'El impostor era' : 'Los impostores eran'}
            </p>
            <p className="text-3xl font-display font-black text-[#ff6b6b] break-words">
              {impostorNumbers.length === 1
                ? `Jugador ${impostorNumbers[0]}`
                : `Jugadores ${impostorNumbers.slice(0, -1).join(', ')} y ${impostorNumbers[impostorNumbers.length - 1]}`}
            </p>
            <p className="text-[#c5cbe6] mt-6">La palabra era</p>
            <p
              className="font-display font-black text-neon-cyan uppercase break-words leading-tight"
              style={{ fontSize: wordFontSize(word) }}
            >
              {word}
            </p>
            <p className="text-sm text-[#c5cbe6] mt-1 mb-6">{categoryName}</p>
            <button onClick={onNewRound} className="btn-neon btn-neon-pink w-full mb-3">
              Jugar otra ronda
            </button>
            <button onClick={() => setShowWord(false)} className="btn-neon btn-ghost w-full">
              Volver
            </button>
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
            className="modal-card text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-display font-bold">
              {confirmAction === 'category' ? '¿Cambiar categoría?' : '¿Salir al inicio?'}
            </h2>
            <p className="text-[#c5cbe6] mt-2 mb-6">Se perderá la configuración de esta ronda.</p>
            <div className="flex flex-col gap-3">
              <button onClick={handleConfirm} className="btn-neon btn-neon-pink w-full">
                Confirmar
              </button>
              <button onClick={() => setConfirmAction(null)} className="btn-neon btn-ghost w-full">
                Cancelar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default RoundEndScreen;
