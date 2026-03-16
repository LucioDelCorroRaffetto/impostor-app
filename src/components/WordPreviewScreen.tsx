import { motion } from 'framer-motion';
import { ChevronLeft, RefreshCw } from 'lucide-react';
import React from 'react';

interface WordPreviewScreenProps {
  categoryName: string;
  words: string[];
  isLoading: boolean;
  onConfirm: () => void;
  onRegenerate: () => void;
  onCancel: () => void;
}

const WordPreviewScreen: React.FC<WordPreviewScreenProps> = ({
  categoryName,
  words,
  isLoading,
  onConfirm,
  onRegenerate,
  onCancel,
}) => {
  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="card-glow border-2 border-neon-cyan rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto space-y-4"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
      >
        {/* Header */}
        <div>
          <h2 className="title-glow text-2xl md:text-3xl mb-2">
            {categoryName}
          </h2>
          <p className="text-gray-400 text-sm">
            {words.length} palabras generadas
          </p>
        </div>

        {/* Words Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-2 min-h-[200px] bg-black bg-opacity-30 rounded-xl p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.03, delayChildren: 0.1 }}
        >
          {words.map((word, index) => (
            <motion.div
              key={`${word}-${index}`}
              className="bg-gradient-to-br from-neon-cyan/20 to-neon-pink/10 border border-neon-cyan/30 rounded-lg p-2 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
            >
              <span className="text-sm font-semibold text-neon-cyan break-words">
                {word}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 btn-neon btn-neon-purple px-4 py-3 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ChevronLeft size={16} color="#ffffff" strokeWidth={2.6} className="shrink-0" />
            Atrás
          </button>

          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className="flex-1 btn-neon btn-neon-purple px-4 py-3 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
            Regenerar
          </button>

          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 btn-neon btn-neon-green px-4 py-3 text-sm font-bold disabled:opacity-50"
          >
            Usar Categoría
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center">
          Puedes regenerar las palabras si no te gustan
        </p>
      </motion.div>
    </motion.div>
  );
};

export default WordPreviewScreen;
