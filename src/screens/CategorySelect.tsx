import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import React from 'react';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data/categories';

interface CategorySelectScreenProps {
  onCategorySelect: (categoryId: string) => void;
  onBack: () => void;
}

const CategorySelectScreen: React.FC<CategorySelectScreenProps> = ({
  onCategorySelect,
  onBack,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setTimeout(() => onCategorySelect(categoryId), 300);
  };

  return (
    <div className="space-bg min-h-screen p-4">
      {/* Header */}
      <motion.div
        className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 pt-2 sm:pt-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onBack}
          className="btn-neon btn-neon-purple p-2 sm:p-3 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12"
        >
          <ChevronLeft size={20} className="sm:block" />
          <ChevronLeft size={24} className="hidden sm:block" />
        </button>
        <h1 className="title-glow text-xl sm:text-2xl md:text-3xl">Categorías</h1>
      </motion.div>

      {/* Categories Grid */}
      <motion.div
        className="grid grid-cols-2 gap-3 sm:gap-4 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
      >
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <CategoryCard
              name={category.name}
              emoji="🎮"
              isSelected={selectedCategory === category.id}
              onClick={() => handleCategoryClick(category.id)}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default CategorySelectScreen;
