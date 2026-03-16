import { motion } from 'framer-motion';
import React from 'react';

interface CategoryCardProps {
  name: string;
  emoji: string;
  isSelected: boolean;
  onClick: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  name,
  emoji,
  isSelected,
  onClick,
}) => {
  const categoryEmojis: { [key: string]: string } = {
    'Fútbol': '⚽',
    'Cine': '🎬',
    'Países': '🌍',
    'Cultura Argentina': '🇦🇷',
    'Animales': '🐾',
    'Comida': '🍽️',
    'Tecnología': '💻',
    'Profesiones': '👨‍💼',
    'Objetos Cotidianos': '🏠',
    'Series y TV': '📺',
    'Videojuegos': '🎮',
    'Música': '🎵',
    'Deportes': '🏆',
  };

  return (
    <motion.button
      onClick={onClick}
      className={`rounded-2xl p-3 sm:p-4 md:p-6 transition-all duration-300 relative overflow-hidden w-full min-h-[120px] flex flex-col justify-center ${
        isSelected
          ? 'card-glow-cyan border-2 border-neon-cyan'
          : 'card-glow border-2 border-neon-pink hover:border-neon-cyan'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, scale: isSelected ? [1, 1.03, 1] : 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col items-center gap-1 sm:gap-2">
        <span className="text-2xl sm:text-3xl md:text-4xl">{categoryEmojis[name] || emoji}</span>
        <h3 className="font-display font-bold text-xs sm:text-sm md:text-base lg:text-lg uppercase tracking-wider text-center break-words">
          {name}
        </h3>
      </div>

      {isSelected && (
        <motion.div
          className="absolute inset-0 border-2 border-neon-cyan rounded-2xl"
          animate={{
            boxShadow: [
              'inset 0 0 20px rgba(0, 217, 255, 0.3)',
              'inset 0 0 40px rgba(0, 217, 255, 0.6)',
              'inset 0 0 20px rgba(0, 217, 255, 0.3)',
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ pointerEvents: 'none' }}
        />
      )}
    </motion.button>
  );
};

export default CategoryCard;
