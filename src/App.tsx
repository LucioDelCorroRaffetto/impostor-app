import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HomeScreen from './screens/Home';
import CategorySelectScreen from './screens/CategorySelect';
import GameSetupScreen from './screens/GameSetup';
import RevealRolesScreen from './screens/RevealRoles';
import GameInProgressScreen from './screens/GameInProgress';
import RoundEndScreen from './screens/RoundEnd';
import { categories } from './data/categories';
import { selectWord } from './utils/wordSelector';
import { generateRoles, GamePlayer } from './utils/roleGenerator';
import './index.css';

type Screen =
  | 'home'
  | 'category-select'
  | 'game-setup'
  | 'reveal-roles'
  | 'game-in-progress'
  | 'round-end';

interface GameState {
  screen: Screen;
  selectedCategory: string | null;
  categoryName: string;
  categoryWords: string[];
  players: GamePlayer[];
  word: string;
  playerCount: number;
  impostorCount: number;
  starterPlayerNumber: number;
}

function App() {
  const [gameState, setGameState] = useState<GameState>({
    screen: 'home',
    selectedCategory: null,
    categoryName: '',
    categoryWords: [],
    players: [],
    word: '',
    playerCount: 0,
    impostorCount: 0,
    starterPlayerNumber: 0,
  });

  const handlePlayClick = () => {
    setGameState(prev => ({ ...prev, screen: 'category-select' }));
  };

  const handleCategorySelect = (categoryId: string, categoryData?: { name: string; words: string[] }) => {
    let category: typeof categories[0] | undefined;

    if (categoryData) {
      category = { id: categoryId, name: categoryData.name, words: categoryData.words };
    } else {
      category = categories.find(c => c.id === categoryId);
    }

    if (category) {
      setGameState(prev => ({
        ...prev,
        screen: 'game-setup',
        selectedCategory: categoryId,
        categoryName: category.name,
        categoryWords: category.words,
      }));
    }
  };

  const handleStartGame = (players: number, impostors: number) => {
    if (gameState.categoryWords.length > 0) {
      const word = selectWord(gameState.selectedCategory!, gameState.categoryWords);
      const gamePlayers = generateRoles(players, impostors);

      setGameState(prev => ({
        ...prev,
        screen: 'reveal-roles',
        players: gamePlayers,
        word,
        playerCount: players,
        impostorCount: impostors,
      }));
    }
  };

  const handleRevealComplete = (starterPlayerNumber: number) => {
    setGameState(prev => ({ ...prev, screen: 'game-in-progress', starterPlayerNumber }));
  };

  const handleEndRound = () => {
    setGameState(prev => ({ ...prev, screen: 'round-end' }));
  };

  const handleNewRound = () => {
    if (gameState.categoryWords.length > 0) {
      const word = selectWord(gameState.selectedCategory!, gameState.categoryWords);
      const gamePlayers = generateRoles(gameState.playerCount, gameState.impostorCount);

      setGameState(prev => ({
        ...prev,
        screen: 'reveal-roles',
        players: gamePlayers,
        word,
      }));
    }
  };

  const handleChangeCategory = () => {
    setGameState(prev => ({ ...prev, screen: 'category-select' }));
  };

  const handleBackToHome = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'home',
      selectedCategory: null,
      categoryName: '',
      players: [],
      word: '',
    }));
  };

  const handleBackToCategorySelect = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'category-select',
    }));
  };

  const handleBackToReveal = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'game-setup',
    }));
  };

  return (
    <AnimatePresence mode="wait">
      {gameState.screen === 'home' && (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <HomeScreen onPlayClick={handlePlayClick} />
        </motion.div>
      )}

      {gameState.screen === 'category-select' && (
        <motion.div
          key="category-select"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <CategorySelectScreen
            onCategorySelect={handleCategorySelect}
            onBack={handleBackToHome}
          />
        </motion.div>
      )}

      {gameState.screen === 'game-setup' && (
        <motion.div
          key="game-setup"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <GameSetupScreen
            categoryName={gameState.categoryName}
            onStartGame={handleStartGame}
            onBack={handleBackToCategorySelect}
          />
        </motion.div>
      )}

      {gameState.screen === 'reveal-roles' && (
        <motion.div
          key="reveal-roles"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <RevealRolesScreen
            players={gameState.players}
            word={gameState.word}
            onComplete={handleRevealComplete}
            onBack={handleBackToReveal}
          />
        </motion.div>
      )}

      {gameState.screen === 'game-in-progress' && (
        <motion.div
          key="game-in-progress"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          <GameInProgressScreen
            starterPlayerNumber={gameState.starterPlayerNumber}
            categoryName={gameState.categoryName}
            playerCount={gameState.playerCount}
            impostorCount={gameState.impostorCount}
            onEndRound={handleEndRound}
          />
        </motion.div>
      )}

      {gameState.screen === 'round-end' && (
        <motion.div
          key="round-end"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          <RoundEndScreen
            categoryName={gameState.categoryName}
            impostorNumbers={gameState.players.filter(p => p.role === 'impostor').map(p => p.id)}
            word={gameState.word}
            onNewRound={handleNewRound}
            onChangeCategory={handleChangeCategory}
            onHome={handleBackToHome}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
