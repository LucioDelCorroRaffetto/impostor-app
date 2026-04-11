import { motion } from 'framer-motion';
import React from 'react';
import AmongUsCharacter from './AmongUsCharacter';

const PLAYER_COLORS = [
  '#c51111', '#132ed2', '#117f2d', '#ee54bb',
  '#f07d0c', '#f5f557', '#6b2fbb', '#38fedc',
  '#71491e', '#50ef39', '#e8d1c4', '#3f484e',
];

interface PrivacyScreenProps {
  playerNumber: number;
  onReady: () => void;
}

const PrivacyScreen: React.FC<PrivacyScreenProps> = ({ playerNumber, onReady }) => {
  return (
    <motion.div
      className="w-full h-screen flex flex-col items-center justify-center space-y-8 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Among Us character for this player */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <AmongUsCharacter
          color={PLAYER_COLORS[(playerNumber - 1) % PLAYER_COLORS.length]}
          size={100}
          design="neon"
        />
      </motion.div>

      {/* Instruction */}
      <motion.div
        className="text-center space-y-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <p className="text-base sm:text-lg md:text-xl text-white/70 font-display">
          Pasá el teléfono al
        </p>
        <motion.div
          animate={{
            textShadow: [
              '0 0 20px rgba(255, 0, 110, 0)',
              '0 0 40px rgba(255, 0, 110, 0.5)',
              '0 0 20px rgba(255, 0, 110, 0)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl sm:text-6xl md:text-7xl font-display font-black text-neon-pink"
        >
          Jugador {playerNumber}
        </motion.div>
      </motion.div>

      {/* Ready Button */}
      <motion.button
        onClick={onReady}
        className="btn-neon btn-neon-green w-full max-w-sm py-4 sm:py-5 text-lg sm:text-xl mt-12"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: 1,
          scale: 1,
          boxShadow: [
            '0 0 20px rgba(57, 255, 20, 0.3)',
            '0 0 40px rgba(57, 255, 20, 0.6)',
            '0 0 20px rgba(57, 255, 20, 0.3)',
          ],
        }}
        transition={{
          opacity: { delay: 0.3, duration: 0.4 },
          scale: { delay: 0.3, duration: 0.4 },
          boxShadow: { delay: 0.5, duration: 1.5, repeat: Infinity },
        }}
      >
        ✓ Estoy Listo
      </motion.button>

      {/* Decorative elements */}
      <motion.div
        className="fixed bottom-6 left-4 right-4 text-center text-white/30 text-xs sm:text-sm"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        💡 Asegúrate de que el anterior jugador no pueda ver
      </motion.div>
    </motion.div>
  );
};

export default PrivacyScreen;
