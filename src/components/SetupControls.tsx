import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import React from 'react';

interface SetupControlsProps {
  players: number;
  maxPlayers: number;
  minPlayers: number;
  impostors: number;
  maxImpostors: number;
  onPlayersChange: (value: number) => void;
  onImpostorsChange: (value: number) => void;
}

const SetupControls: React.FC<SetupControlsProps> = ({
  players,
  maxPlayers,
  minPlayers,
  impostors,
  maxImpostors,
  onPlayersChange,
  onImpostorsChange,
}) => {
  return (
    <div className="w-full space-y-6 sm:space-y-8">
      {/* Players Control */}
      <motion.div
        className="card-glow-cyan p-5 sm:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex flex-col gap-4 sm:gap-5">
          <label className="text-lg sm:text-xl font-display font-bold text-neon-cyan">
            Cantidad de Jugadores
          </label>
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <motion.button
              onClick={() => onPlayersChange(Math.max(minPlayers, players - 1))}
              disabled={players <= minPlayers}
              aria-label="Quitar jugador"
              className="btn-neon btn-neon-cyan disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center py-3 sm:py-4 px-4 sm:px-5 rounded-lg"
              whileTap={{ scale: 0.9 }}
            >
              <Minus size={20} />
            </motion.button>

            <motion.div
              key={players}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-neon-cyan"
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {players}
            </motion.div>

            <motion.button
              onClick={() => onPlayersChange(Math.min(maxPlayers, players + 1))}
              disabled={players >= maxPlayers}
              aria-label="Agregar jugador"
              className="btn-neon btn-neon-cyan disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center py-3 sm:py-4 px-4 sm:px-5 rounded-lg"
              whileTap={{ scale: 0.9 }}
            >
              <Plus size={20} />
            </motion.button>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={minPlayers}
            max={maxPlayers}
            value={players}
            onChange={(e) => onPlayersChange(parseInt(e.target.value))}
            className="w-full h-3 bg-space-dark rounded-lg appearance-none cursor-pointer accent-neon-cyan"
          />
          <span className="text-xs sm:text-sm text-neon-cyan opacity-75 text-center">
            {minPlayers} - {maxPlayers} jugadores
          </span>
        </div>
      </motion.div>

      {/* Impostors Control */}
      <motion.div
        className="card-glow-purple p-5 sm:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex flex-col gap-4 sm:gap-5">
          <label className="text-lg sm:text-xl font-display font-bold text-neon-purple">
            Impostores
          </label>
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <motion.button
              onClick={() => onImpostorsChange(Math.max(1, impostors - 1))}
              disabled={impostors <= 1}
              aria-label="Quitar impostor"
              className="btn-neon btn-neon-purple disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center py-3 sm:py-4 px-4 sm:px-5 rounded-lg"
              whileTap={{ scale: 0.9 }}
            >
              <Minus size={20} />
            </motion.button>

            <motion.div
              key={impostors}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-neon-purple"
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {impostors}
            </motion.div>

            <motion.button
              onClick={() => onImpostorsChange(Math.min(maxImpostors, impostors + 1))}
              disabled={impostors >= maxImpostors}
              aria-label="Agregar impostor"
              className="btn-neon btn-neon-purple disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center py-3 sm:py-4 px-4 sm:px-5 rounded-lg"
              whileTap={{ scale: 0.9 }}
            >
              <Plus size={20} />
            </motion.button>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={1}
            max={maxImpostors}
            value={impostors}
            onChange={(e) => onImpostorsChange(parseInt(e.target.value))}
            className="w-full h-3 bg-space-dark rounded-lg appearance-none cursor-pointer accent-neon-purple"
          />
          <span className="text-xs sm:text-sm text-neon-purple opacity-75 text-center">
            1 - {maxImpostors} impostores
          </span>
        </div>
      </motion.div>

      {/* Info */}
      <motion.div
        className="text-center p-4 rounded-lg bg-neon-yellow/10 border border-neon-yellow/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xs sm:text-sm text-neon-yellow font-semibold">
          {players - impostors} jugador{players - impostors !== 1 ? 'es' : ''} normal
          {players - impostors !== 1 ? 'es' : ''} vs {impostors} impostor{impostors !== 1 ? 'es' : ''}
        </p>
      </motion.div>
    </div>
  );
};

export default SetupControls;
