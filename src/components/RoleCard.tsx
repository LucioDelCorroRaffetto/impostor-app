import { motion } from 'framer-motion';
import React, { useEffect } from 'react';
import { vibrate } from '../utils/haptics';
import AmongUsCharacter from './AmongUsCharacter';

interface RoleCardProps {
  word?: string;
  isImpostor: boolean;
  isRevealed: boolean;
  onTap?: () => void;
}

const RoleCard: React.FC<RoleCardProps> = ({ word, isImpostor, isRevealed, onTap }) => {
  useEffect(() => {
    if (isImpostor && isRevealed) {
      vibrate(200);
    }
  }, [isImpostor, isRevealed]);

  if (!isRevealed) {
    return (
      <motion.button
        onClick={onTap}
        className="w-full min-h-48 sm:h-64 flex items-center justify-center px-4 py-6 rounded-2xl border-2 border-neon-cyan bg-space-dark/50 hover:bg-space-dark/80 transition-colors cursor-pointer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-center">
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xl sm:text-2xl md:text-3xl font-display text-center text-neon-cyan font-bold"
          >
            🔒 Tocar para Revelar
          </motion.p>
          <motion.p
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
            className="text-xs sm:text-sm text-neon-cyan/60 mt-2"
          >
            (Asegúrate de estar solo)
          </motion.p>
        </div>
      </motion.button>
    );
  }

  if (isImpostor) {
    return (
      <motion.div
        className="w-full rounded-2xl overflow-hidden"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, x: [0, -3, 3, -3, 0], rotateZ: [0, -0.5, 0.5, -0.5, 0] }}
        transition={{
          scale: { delay: 0.1, duration: 0.6, type: 'spring', stiffness: 120, damping: 15 },
          opacity: { delay: 0.1, duration: 0.6 },
          x: { duration: 0.4, repeat: 0, times: [0, 0.25, 0.5, 0.75, 1] },
        }}
      >
        {/* Red glow card */}
        <motion.div
          className="bg-gradient-to-br from-red-600/50 to-red-700/50 backdrop-blur-md rounded-2xl border-2 border-red-500 py-10 sm:py-14 md:py-16 px-4 sm:px-6"
          animate={{
            boxShadow: [
              '0 0 40px rgba(239, 68, 68, 0.5), inset 0 0 40px rgba(239, 68, 68, 0.2)',
              '0 0 80px rgba(255, 0, 0, 1), inset 0 0 60px rgba(255, 0, 0, 0.3)',
              '0 0 40px rgba(239, 68, 68, 0.5), inset 0 0 40px rgba(239, 68, 68, 0.2)',
            ],
            borderColor: [
              'rgba(239, 68, 68, 0.8)',
              'rgba(255, 50, 50, 1)',
              'rgba(239, 68, 68, 0.8)',
            ],
          }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          {/* Main text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-center space-y-3 sm:space-y-4"
          >
            <motion.div
              animate={{
                textShadow: [
                  '0 0 20px rgba(255, 0, 0, 0.4)',
                  '0 0 50px rgba(255, 0, 0, 1)',
                  '0 0 20px rgba(255, 0, 0, 0.4)',
                ],
              }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-center text-red-100"
            >
              ERES EL
            </motion.div>

            <motion.div
              animate={{
                textShadow: [
                  '0 0 30px rgba(255, 0, 0, 0.5)',
                  '0 0 60px rgba(255, 0, 0, 1)',
                  '0 0 30px rgba(255, 0, 0, 0.5)',
                ],
                scale: [1, 1.08, 1],
                y: [0, -5, 0],
              }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-center text-red-100 leading-tight"
            >
              IMPOSTOR
            </motion.div>

            {/* Among Us impostor character */}
            <motion.div
              className="flex justify-center"
              animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <AmongUsCharacter color="#c51111" size={90} variant="impostor" design="neon" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="w-full rounded-2xl"
      initial={{ scale: 0.8, rotateY: -90, opacity: 0 }}
      animate={{ scale: 1, rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
    >
      <motion.div
        className="bg-gradient-to-br from-neon-pink/20 to-neon-purple/20 backdrop-blur-md border-2 border-neon-pink rounded-2xl py-8 sm:py-12 px-4 sm:px-6"
        animate={{
          boxShadow: [
            '0 0 30px rgba(255, 0, 110, 0.3), inset 0 0 30px rgba(255, 0, 110, 0.1)',
            '0 0 60px rgba(255, 0, 110, 0.6), inset 0 0 40px rgba(255, 0, 110, 0.2)',
            '0 0 30px rgba(255, 0, 110, 0.3), inset 0 0 30px rgba(255, 0, 110, 0.1)',
          ],
          borderColor: [
            'rgba(255, 0, 110, 0.7)',
            'rgba(255, 0, 110, 1)',
            'rgba(255, 0, 110, 0.7)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Crewmate character */}
        <motion.div
          className="flex justify-center mb-2"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <AmongUsCharacter color="#132ed2" size={80} variant="crewmate" design="neon" />
        </motion.div>

        <p className="text-sm sm:text-base text-neon-pink text-center font-bold mb-2 sm:mb-3">
          Eres tripulante. Tu palabra es:
        </p>
        <motion.p
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-center text-neon-cyan uppercase break-words mb-3 sm:mb-4"
        >
          {word}
        </motion.p>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-2xl sm:text-3xl text-center"
        >
          ✨
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default RoleCard;
