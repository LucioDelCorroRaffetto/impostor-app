import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import React, { useState } from 'react';
import PlayerReveal from '../components/PlayerReveal';
import PrivacyScreen from '../components/PrivacyScreen';
import RoleCard from '../components/RoleCard';
import { playerColor } from '../utils/playerColors';
import { GamePlayer } from '../utils/roleGenerator';

interface RevealRolesScreenProps {
  players: GamePlayer[];
  word: string;
  onComplete: (starterPlayerNumber: number) => void;
  onBack: () => void;
}

type Step = 'pass' | 'ready' | 'role';

const RevealRolesScreen: React.FC<RevealRolesScreenProps> = ({
  players,
  word,
  onComplete,
  onBack,
}) => {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [step, setStep] = useState<Step>('pass');

  const currentPlayer = players[currentPlayerIndex];
  const isImpostor = currentPlayer.role === 'impostor';
  const isLastPlayer = currentPlayerIndex === players.length - 1;

  const handleNext = () => {
    if (isLastPlayer) {
      const starterIndex = Math.floor(Math.random() * players.length);
      onComplete(players[starterIndex].id);
    } else {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
      setStep('pass');
    }
  };

  const background =
    step === 'pass' ? '' : step === 'role' ? (isImpostor ? 'impostor-bg' : 'crew-bg') : 'space-bg';

  return (
    <div
      data-testid="reveal-screen"
      className={`screen ${background} flex flex-col`}
      style={step === 'pass' ? { backgroundColor: playerColor(currentPlayer.id) } : undefined}
    >
      <button
        onClick={onBack}
        className={`btn-icon self-start ${step === 'pass' ? 'btn-icon-ink' : ''}`}
        aria-label="Volver atrás"
      >
        <ChevronLeft size={24} strokeWidth={2.6} />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${step}-${currentPlayerIndex}`}
          className="relative flex-1 w-full max-w-md mx-auto flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {step === 'pass' ? (
            <PrivacyScreen playerNumber={currentPlayer.id} onReady={() => setStep('ready')} />
          ) : (
            <>
              <div className="flex-1 flex items-center py-6">
                {step === 'ready' ? (
                  <PlayerReveal playerNumber={currentPlayer.id} totalPlayers={players.length} />
                ) : (
                  <RoleCard playerNumber={currentPlayer.id} word={word} isImpostor={isImpostor} />
                )}
              </div>
              {step === 'ready' ? (
                <button onClick={() => setStep('role')} className="btn-neon btn-neon-pink w-full">
                  Ver mi rol
                </button>
              ) : (
                <button onClick={handleNext} className="btn-neon btn-ghost w-full">
                  {isLastPlayer ? 'Empezar a jugar' : 'Siguiente'}
                </button>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RevealRolesScreen;
