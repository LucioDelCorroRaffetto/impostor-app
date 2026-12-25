import { motion } from 'framer-motion';
import React, { useEffect } from 'react';
import { vibrate } from '../utils/haptics';
import { playerColor } from '../utils/playerColors';
import { wordFontSize } from '../utils/wordFontSize';
import AmongUsCharacter from './AmongUsCharacter';

interface RoleCardProps {
  playerNumber: number;
  word: string;
  isImpostor: boolean;
}

const RoleCard: React.FC<RoleCardProps> = ({ playerNumber, word, isImpostor }) => {
  useEffect(() => {
    if (isImpostor) vibrate(200);
  }, [isImpostor]);

  return (
    <motion.div
      className="w-full text-center"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 140, damping: 14 }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <AmongUsCharacter
          color={isImpostor ? '#ff3b3b' : playerColor(playerNumber)}
          size={150}
          variant={isImpostor ? 'impostor' : 'crewmate'}
          design="neon"
        />
      </motion.div>

      {isImpostor ? (
        <>
          <p className="text-lg sm:text-xl font-display text-[#ffd0d0] mt-5">Sos el</p>
          <h1 className="text-5xl sm:text-6xl font-display font-black text-[#ff6b6b] leading-tight">
            IMPOSTOR
          </h1>
          <p className="text-base text-[#ffd9d9] mt-2">Disimulá y descubrí la palabra</p>
        </>
      ) : (
        <>
          <p className="text-lg sm:text-xl font-display text-[#c5cbe6] mt-5">Tu palabra es</p>
          <h1
            className="font-display font-black text-neon-cyan leading-tight uppercase break-words"
            style={{ fontSize: wordFontSize(word) }}
          >
            {word}
          </h1>
          <p className="text-base text-[#c5cbe6] mt-2">Dá pistas sin decirla</p>
        </>
      )}
    </motion.div>
  );
};

export default RoleCard;
