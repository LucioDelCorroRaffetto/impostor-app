import { motion } from 'framer-motion';
import React from 'react';
import AmongUsCharacter from './AmongUsCharacter';

interface PrivacyScreenProps {
  playerNumber: number;
  onReady: () => void;
}

// Drawn in dark ink: RevealRoles paints the whole screen with the player's color
const PrivacyScreen: React.FC<PrivacyScreenProps> = ({ playerNumber, onReady }) => (
  <div className="flex-1 w-full flex flex-col text-space-darker">
    <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <AmongUsCharacter color="#050811" size={140} design="neon" glow={false} />
      </motion.div>
      <p className="text-lg sm:text-xl font-display font-semibold mt-6">Pasale el teléfono a</p>
      <h1 className="text-5xl sm:text-6xl font-display font-black leading-tight">
        Jugador {playerNumber}
      </h1>
      <p className="text-sm sm:text-base mt-3">Que nadie más mire la pantalla</p>
    </div>
    <button onClick={onReady} className="btn-neon btn-ink w-full">
      Estoy listo
    </button>
  </div>
);

export default PrivacyScreen;
