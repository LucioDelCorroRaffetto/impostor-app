import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import PlayerReveal from '../components/PlayerReveal';
import PrivacyScreen from '../components/PrivacyScreen';
import RoleCard from '../components/RoleCard';
import { GamePlayer } from '../utils/roleGenerator';

interface RevealRolesScreenProps {
  players: GamePlayer[];
  word: string;
  onComplete: (starterPlayerNumber: number) => void;
  onBack: () => void;
}

const RevealRolesScreen: React.FC<RevealRolesScreenProps> = ({
  players,
  word,
  onComplete,
  onBack,
}) => {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    setIsPlayerReady(false);
    setIsRevealed(false);
  }, [currentPlayerIndex]);

  const currentPlayer = players[currentPlayerIndex];
  const isLastPlayer = currentPlayerIndex === players.length - 1;

  const handlePlayerReady = () => {
    setIsPlayerReady(true);
  };

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const handleCardTap = () => {
    if (!isRevealed) {
      handleReveal();
    }
  };

  const handleNext = () => {
    if (isLastPlayer) {
      const starterIndex = Math.floor(Math.random() * players.length);
      const starterPlayerNumber = players[starterIndex].id;
      onComplete(starterPlayerNumber);
    } else {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    }
  };

  return (
    <div className="space-bg min-h-screen flex flex-col justify-between p-4 pb-4 overflow-hidden">
      {/* Header with back button */}
      <motion.button
        onClick={onBack}
        className="btn-neon btn-neon-purple p-2 sm:p-3 flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 mb-4 sm:mb-6 self-start rounded-full"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        title="Volver atras"
      >
        <ChevronRight
          size={28}
          strokeWidth={3}
          color="#ffffff"
          className="transform rotate-180 text-white shrink-0"
        />
      </motion.button>

      {/* Main content - centered and responsive */}
      <div className="flex-1 flex flex-col justify-center items-center w-full max-w-md mx-auto gap-4 sm:gap-6 px-2">
        <AnimatePresence mode="wait">
          {/* Privacy Screen - shown first */}
          {!isPlayerReady && (
            <motion.div
              key={`privacy-${currentPlayerIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <PrivacyScreen
                playerNumber={currentPlayer.id}
                onReady={handlePlayerReady}
              />
            </motion.div>
          )}

          {/* Player Reveal and Role Card */}
          {isPlayerReady && !isRevealed && (
            <motion.div
              key={`reveal-${currentPlayerIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <PlayerReveal playerNumber={currentPlayer.id} totalPlayers={players.length} />
            </motion.div>
          )}

          {/* Role Card - shown after player taps or presses button */}
          {isPlayerReady && isRevealed && (
            <motion.div
              key={`role-${currentPlayerIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <RoleCard
                word={word}
                isImpostor={currentPlayer.role === 'impostor'}
                isRevealed={true}
                onTap={handleCardTap}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Buttons - Full width stacked on small screens */}
      <AnimatePresence>
        {isPlayerReady && (
          <motion.div
            className="w-full max-w-md mx-auto space-y-2 sm:space-y-3 flex flex-col gap-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            {!isRevealed && (
              <motion.button
                onClick={handleReveal}
                className="w-full btn-neon btn-neon-pink py-4 sm:py-5 text-base sm:text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(255, 0, 110, 0.5)',
                    '0 0 40px rgba(255, 0, 110, 1)',
                    '0 0 20px rgba(255, 0, 110, 0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                👁️ Revelar
              </motion.button>
            )}

            {isRevealed && (
              <motion.button
                onClick={handleNext}
                className="w-full btn-neon btn-neon-cyan py-4 sm:py-5 text-base sm:text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {isLastPlayer ? '✓ Completado' : 'Siguiente →'}
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RevealRolesScreen;
