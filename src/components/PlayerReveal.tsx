import { motion } from 'framer-motion';
import React from 'react';

interface PlayerRevealProps {
  playerNumber: number;
  totalPlayers: number;
}

const PlayerReveal: React.FC<PlayerRevealProps> = ({ playerNumber, totalPlayers }) => {
  const progress = (playerNumber / totalPlayers) * 100;

  return (
    <motion.div
      className="w-full space-y-6 sm:space-y-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Player Number */}
      <motion.div
        className="text-center"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-xs sm:text-sm md:text-base text-neon-cyan font-bold mb-1 sm:mb-2">JUGADOR</p>
        <motion.p
          key={playerNumber}
          className="text-5xl sm:text-6xl md:text-7xl font-display font-black text-transparent bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan bg-clip-text"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          {playerNumber}
        </motion.p>
      </motion.div>

      {/* Progress bar */}
      <div className="w-full bg-space-dark rounded-full h-3 sm:h-4 overflow-hidden border border-neon-cyan">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-pink to-neon-cyan"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      </div>

      {/* Player count info */}
      <div className="text-center text-neon-cyan/75 text-xs sm:text-sm">
        Jugador {playerNumber} de {totalPlayers}
      </div>

      {/* Instruction */}
      <motion.div
        className="card-glow-cyan text-center py-6 sm:py-8 px-4"
        animate={{
          boxShadow: [
            '0 0 20px rgba(0, 217, 255, 0.3)',
            '0 0 40px rgba(0, 217, 255, 0.6)',
            '0 0 20px rgba(0, 217, 255, 0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-lg sm:text-xl md:text-2xl font-display font-bold text-neon-cyan">
          Pasa el teléfono
        </p>
        <p className="text-sm sm:text-base md:text-lg text-neon-cyan/75 mt-2">
          ¡Sin que otros vean!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default PlayerReveal;
