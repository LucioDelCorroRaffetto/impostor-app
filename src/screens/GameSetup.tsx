import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import React, { useState } from 'react';
import SetupControls from '../components/SetupControls';

interface GameSetupScreenProps {
  categoryName: string;
  onStartGame: (players: number, impostors: number) => void;
  onBack: () => void;
}

const GameSetupScreen: React.FC<GameSetupScreenProps> = ({
  categoryName,
  onStartGame,
  onBack,
}) => {
  const [players, setPlayers] = useState(5);
  const [impostors, setImpostors] = useState(1);

  const maxImpostors = Math.max(1, players - 1);

  const handlePlayersChange = (value: number) => {
    setPlayers(value);
    // Fewer players lowers the impostor limit, so bring the current value down with it
    setImpostors((current) => Math.min(current, Math.max(1, value - 1)));
  };

  const handleImpostorsChange = (value: number) => {
    setImpostors(Math.min(value, maxImpostors));
  };

  const handleStartGame = () => {
    onStartGame(players, impostors);
  };

  return (
    <div className="space-bg min-h-screen p-4 pb-24 sm:pb-32 flex flex-col">
      {/* Header */}
      <motion.div
        className="flex items-center gap-2 sm:gap-4 mb-6 sm:mb-8 pt-2 sm:pt-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onBack}
          aria-label="Volver a categorías"
          className="btn-neon btn-neon-purple p-2 sm:p-3 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0"
        >
          <ChevronLeft size={22} color="#ffffff" strokeWidth={2.6} className="shrink-0" />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-white/50 truncate">Categoría:</p>
          <h1 className="title-glow text-base sm:text-lg md:text-xl break-words leading-snug line-clamp-3 max-w-xs">{categoryName}</h1>
        </div>
      </motion.div>

      {/* Setup Controls */}
      <motion.div
        className="max-w-md mx-auto mb-6 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <SetupControls
          players={players}
          maxPlayers={20}
          minPlayers={3}
          impostors={impostors}
          maxImpostors={maxImpostors}
          onPlayersChange={handlePlayersChange}
          onImpostorsChange={handleImpostorsChange}
        />
      </motion.div>

      {/* Start Button */}
      <motion.div
        className="fixed bottom-4 left-4 right-4 max-w-md mx-auto sm:relative sm:mt-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <motion.button
          onClick={handleStartGame}
          className="btn-neon btn-neon-green w-full text-base sm:text-lg md:text-xl py-4 sm:py-5 md:py-6"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              '0 0 20px rgba(57, 255, 20, 0.5)',
              '0 0 40px rgba(57, 255, 20, 0.8)',
              '0 0 20px rgba(57, 255, 20, 0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🚀 Comenzar Ronda
        </motion.button>
      </motion.div>
    </div>
  );
};

export default GameSetupScreen;
