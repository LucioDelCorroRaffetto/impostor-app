import { motion } from 'framer-motion';
import {
  Briefcase, Clapperboard, CupSoda, Dices, Gamepad2, Globe, House, Laptop, Music, PawPrint,
  PencilLine, Sparkles, Trophy, Tv, Utensils, Volleyball, type LucideIcon,
} from 'lucide-react';
import React from 'react';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  futbol: Volleyball,
  cine: Clapperboard,
  paises: Globe,
  cultura_argentina: CupSoda,
  animales: PawPrint,
  comida: Utensils,
  tecnologia: Laptop,
  profesiones: Briefcase,
  objetos_cotidianos: House,
  series_tv: Tv,
  videojuegos: Gamepad2,
  musica: Music,
  deportes: Trophy,
  personalizada: PencilLine,
  absurda: Dices,
};

interface CategoryCardProps {
  id: string;
  name: string;
  isSelected: boolean;
  /** Made by the AI rather than taken from a fixed word list */
  isAi?: boolean;
  onClick: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ id, name, isSelected, isAi, onClick }) => {
  const Icon = CATEGORY_ICONS[id] ?? Sparkles;
  const iconColor = isSelected ? 'text-neon-cyan' : isAi ? 'text-[#ff5c9f]' : 'text-[#c9b6ff]';

  return (
    <motion.button
      onClick={onClick}
      aria-pressed={isSelected}
      className={`tile w-full min-h-[112px] sm:min-h-[128px] p-3.5 sm:p-4 flex flex-col justify-between gap-3 text-left ${
        isSelected ? 'tile-selected' : ''
      }`}
      whileTap={{ scale: 0.96 }}
    >
      <Icon size={28} className={`shrink-0 ${iconColor}`} aria-hidden="true" />
      <span className="font-display font-semibold text-[15px] sm:text-base leading-tight break-words w-full">
        {name}
      </span>
    </motion.button>
  );
};

export default CategoryCard;
