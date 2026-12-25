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
    <div className="space-bg screen flex flex-col">
      {/* Header */}
      <motion.div
        className="relative flex items-center gap-4 mb-6 w-full max-w-md mx-auto"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onBack}
          aria-label="Volver a categorías"
          className="btn-icon"
        >
          <ChevronLeft size={24} strokeWidth={2.6} />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[#c5cbe6]">Categoría</p>
          <h1 className="font-display font-bold text-2xl break-words leading-tight line-clamp-2">{categoryName}</h1>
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

      <div className="sticky bottom-5 z-10 mt-auto w-full max-w-md mx-auto">
        <button onClick={handleStartGame} className="btn-neon btn-neon-pink w-full text-xl">
          Comenzar ronda
        </button>
      </div>
    </div>
  );
};

export default GameSetupScreen;
