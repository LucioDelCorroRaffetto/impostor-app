import React from 'react';
import { playerColor } from '../utils/playerColors';
import AmongUsCharacter from './AmongUsCharacter';

interface PlayerRevealProps {
  playerNumber: number;
  totalPlayers: number;
}

const PlayerReveal: React.FC<PlayerRevealProps> = ({ playerNumber, totalPlayers }) => {
  const color = playerColor(playerNumber);

  return (
    <div className="w-full text-center">
      <AmongUsCharacter color={color} size={130} design="neon" />
      <h1 className="text-5xl sm:text-6xl font-display font-black mt-4">Jugador {playerNumber}</h1>
      <p className="text-base sm:text-lg text-[#c5cbe6] mt-3">
        Tocá para ver tu rol, sin que otros vean
      </p>

      <div className="mt-8 h-2 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${(playerNumber / totalPlayers) * 100}%`, backgroundColor: color }}
        />
      </div>
      <p className="text-sm text-[#c5cbe6] mt-2">
        {playerNumber} de {totalPlayers}
      </p>
    </div>
  );
};

export default PlayerReveal;
