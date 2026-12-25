import { motion } from 'framer-motion';
import { ChevronLeft, Loader, X } from 'lucide-react';
import React, { useMemo } from 'react';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data/categories';
import { generateCategoryWords, generateRandomAbsurdCategory } from '../services/aiCategoryService';
import { vibrate } from '../utils/haptics';

interface CategorySelectScreenProps {
  onCategorySelect: (categoryId: string, categoryData?: { name: string; words: string[] }) => void;
  onBack: () => void;
}

const CategorySelectScreen: React.FC<CategorySelectScreenProps> = ({
  onCategorySelect,
  onBack,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [showCustomInput, setShowCustomInput] = React.useState(false);
  const [customCategoryInput, setCustomCategoryInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [customCategories, setCustomCategories] = React.useState<
    Map<string, { id: string; name: string; words: string[] }>
  >(new Map());
  const [burstParticles, setBurstParticles] = React.useState<
    Array<{ id: number; x: number; y: number; color: string }>
  >([]);

  // Bumped whenever the player does something else, so late AI results are ignored
  const requestId = React.useRef(0);
  const selectTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const cancelPending = () => {
    requestId.current++;
    clearTimeout(selectTimer.current);
    setIsLoading(false);
  };

  React.useEffect(
    () => () => {
      requestId.current++;
      clearTimeout(selectTimer.current);
    },
    []
  );

  const handleBack = () => {
    cancelPending();
    onBack();
  };

  const closeCustomInput = () => {
    cancelPending();
    setShowCustomInput(false);
    setError(null);
  };

  const createBurst = () => {
    const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 160;
    const centerY = typeof window !== 'undefined' ? window.innerHeight / 2 : 300;
    const colors = ['#00d9ff', '#ff006e', '#b900ff', '#39ff14'];
    const particles = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: centerX + (Math.random() - 0.5) * 300,
      y: centerY + (Math.random() - 0.5) * 300,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setBurstParticles(particles);
    setTimeout(() => setBurstParticles([]), 800);
  };

  const handleCategoryClick = (
    categoryId: string,
    category?: (typeof customCategories extends Map<string, infer T> ? T : never)
  ) => {
    cancelPending();
    setError(null);
    setSelectedCategory(categoryId);
    selectTimer.current = setTimeout(() => {
      if (category) {
        onCategorySelect(categoryId, { name: category.name, words: category.words });
      } else {
        const stdCategory = categories.find((c) => c.id === categoryId);
        if (stdCategory) {
          onCategorySelect(categoryId, { name: stdCategory.name, words: stdCategory.words });
        }
      }
    }, 300);
  };

  const handleGenerateCategory = async () => {
    if (!customCategoryInput.trim()) {
      setError('Escribí un nombre de categoría.');
      return;
    }

    cancelPending();
    const currentRequest = requestId.current;
    vibrate(30);
    setIsLoading(true);
    setError(null);

    try {
      const words = await generateCategoryWords(customCategoryInput);
      if (currentRequest !== requestId.current) return;

      const categoryId = `custom_${Date.now()}`;
      const newCategory = {
        id: categoryId,
        name: customCategoryInput,
        words: words,
      };

      setCustomCategories((prev) => {
        const updated = new Map(prev);
        updated.set(categoryId, newCategory);
        return updated;
      });

      setShowCustomInput(false);
      setCustomCategoryInput('');
      setSelectedCategory(categoryId);
      createBurst();

      selectTimer.current = setTimeout(() => {
        onCategorySelect(categoryId, {
          name: customCategoryInput,
          words: words,
        });
      }, 300);
    } catch (err) {
      if (currentRequest !== requestId.current) return;
      const message = err instanceof Error ? err.message : 'No se pudo generar la categoría.';
      setError(message);
      console.error('Error generating category:', err);
    } finally {
      if (currentRequest === requestId.current) setIsLoading(false);
    }
  };

  const handleGenerateRandomCategory = async () => {
    if (isLoading) return;

    cancelPending();
    const currentRequest = requestId.current;
    vibrate(30);
    setIsLoading(true);
    setError(null);

    try {
      const randomCategoryName = await generateRandomAbsurdCategory();
      if (currentRequest !== requestId.current) return;

      const words = await generateCategoryWords(randomCategoryName);
      if (currentRequest !== requestId.current) return;

      const categoryId = `custom_${Date.now()}`;
      const newCategory = {
        id: categoryId,
        name: randomCategoryName,
        words: words,
      };

      setCustomCategories((prev) => {
        const updated = new Map(prev);
        updated.set(categoryId, newCategory);
        return updated;
      });

      setSelectedCategory(categoryId);
      createBurst();

      selectTimer.current = setTimeout(() => {
        onCategorySelect(categoryId, {
          name: randomCategoryName,
          words: words,
        });
      }, 300);
    } catch (err) {
      if (currentRequest !== requestId.current) return;
      const message = err instanceof Error ? err.message : 'No se pudo generar la categoría.';
      setError(message);
      console.error('Error generating random category:', err);
    } finally {
      if (currentRequest === requestId.current) setIsLoading(false);
    }
  };

  const allCategories = useMemo(
    () => [...categories, ...Array.from(customCategories.values())],
    [customCategories]
  );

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
          onClick={handleBack}
          className="btn-neon btn-neon-purple p-2 sm:p-3 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12"
          aria-label="Volver"
        >
          <ChevronLeft size={22} color="#ffffff" strokeWidth={2.6} className="shrink-0" />
        </button>
        <h1 className="title-glow text-xl sm:text-2xl md:text-3xl">Categorías</h1>
      </motion.div>

      {/* Categories Grid */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
      >
        {allCategories.map((category, index) => {
          const isNewCategory = category.id.startsWith('custom_');
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: isNewCategory ? 0 : index * 0.05, duration: 0.3 }}
            >
              <CategoryCard
                name={category.name}
                emoji={'🎮'}
                isSelected={selectedCategory === category.id}
                onClick={() => {
                  const custom = customCategories.get(category.id);
                  if (custom) {
                    handleCategoryClick(category.id, custom);
                  } else {
                    handleCategoryClick(category.id);
                  }
                }}
              />
            </motion.div>
          );
        })}

        {/* Custom Category Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: allCategories.length * 0.05 }}
        >
          <CategoryCard
            name="✨ Personalizada"
            emoji="✨"
            isSelected={showCustomInput}
            onClick={() => {
              cancelPending();
              setShowCustomInput(true);
              setError(null);
              setCustomCategoryInput('');
            }}
          />
        </motion.div>

        {/* Random Absurd Category Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: (allCategories.length + 1) * 0.05 }}
        >
          <CategoryCard
            name="🎲 Absurda"
            emoji="🎲"
            isSelected={false}
            onClick={handleGenerateRandomCategory}
          />
        </motion.div>
      </motion.div>

      {/* Custom Category Input Modal */}
      {showCustomInput && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="card-glow border-2 border-neon-pink rounded-2xl p-6 max-w-md w-full space-y-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h2 className="title-glow text-xl md:text-2xl text-center">Nueva Categoría</h2>

            <input
              type="text"
              value={customCategoryInput}
              onChange={(e) => setCustomCategoryInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isLoading) {
                  handleGenerateCategory();
                }
                if (e.key === 'Escape') {
                  closeCustomInput();
                }
              }}
              placeholder="Ej: Películas de terror"
              className="w-full px-4 py-3 rounded-lg bg-black bg-opacity-50 border-2 border-neon-cyan text-white placeholder-gray-400 focus:outline-none focus:border-neon-pink text-sm sm:text-base"
              autoFocus
              disabled={isLoading}
            />

            {error && (
              <motion.div
                className="bg-red-500 bg-opacity-20 border-2 border-red-500 rounded-lg p-3 text-red-300 text-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={closeCustomInput}
                className="flex-1 btn-neon btn-neon-purple px-4 py-2 text-sm font-bold"
              >
                Cancelar
              </button>
              <button
                onClick={handleGenerateCategory}
                disabled={isLoading || !customCategoryInput.trim()}
                className="flex-1 btn-neon btn-neon-cyan px-4 py-2 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader size={16} className="animate-spin" />
                    Generando...
                  </>
                ) : (
                  'Generar'
                )}
              </button>
            </div>

            <div className="bg-neon-cyan/10 rounded-lg p-4 border border-neon-cyan/30">
              <p className="text-xs font-semibold text-neon-cyan">💡 Tip rápido</p>
              <p className="text-xs text-gray-300 mt-1">
                Escribe una categoría clara y específica (ej: "Películas de terror" o "Instrumentos musicales") para obtener palabras útiles.
              </p>
            </div>

            <p className="text-xs text-white/40 text-center">
              Las categorías personalizadas solo duran esta sesión
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* Errors outside the modal (random category) */}
      {error && !showCustomInput && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
          <div
            role="alert"
            className="flex items-center gap-3 p-3 rounded-2xl bg-red-950 border-2 border-red-500 text-red-200 text-sm"
          >
            <p className="flex-1">{error}</p>
            <button onClick={() => setError(null)} aria-label="Cerrar aviso" className="shrink-0 p-1">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
          <div className="flex items-center justify-center gap-3 p-3 rounded-3xl bg-black/60 border border-neon-cyan/40 backdrop-blur">
            <div className="bubble-loader">
              <span />
              <span />
              <span />
            </div>
            <p className="text-sm text-white/80">Generando... puede tardar ~10 seg</p>
          </div>
        </div>
      )}

      {burstParticles.map((particle) => (
        <div
          key={particle.id}
          className="burst-particle burst-item"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: particle.color,
            boxShadow: `0 0 10px ${particle.color}`,
          }}
        />
      ))}
    </div>
  );
};

export default CategorySelectScreen;
