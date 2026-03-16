import { motion } from 'framer-motion';
import { ChevronLeft, RefreshCw, Check } from 'lucide-react';
import React from 'react';

interface CategoryConfirmScreenProps {
  categoryName: string;
  isLoading: boolean;
  onConfirm: () => void;
  onRegenerate: () => void;
  onCancel: () => void;
}

const CategoryConfirmScreen: React.FC<CategoryConfirmScreenProps> = ({
  categoryName,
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
        className="card-glow border-2 border-neon-cyan rounded-2xl p-8 max-w-md w-full space-y-6 text-center"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
      >
        {/* Header */}
        <div>
          <h2 className="title-glow text-2xl md:text-3xl mb-2">Categoría lista</h2>
          <p className="text-gray-400 text-sm">Las palabras han sido generadas en secreto</p>
        </div>

        {/* Category Name */}
        <motion.div
          className="bg-gradient-to-br from-neon-cyan/20 to-neon-pink/10 border border-neon-cyan/50 rounded-xl p-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-gray-400 text-sm mb-2">Categoría</p>
          <h3 className="text-xl md:text-2xl font-bold text-neon-cyan break-words">
            {categoryName}
          </h3>
        </motion.div>

        {isLoading && (
          <motion.div
            className="flex items-center justify-center gap-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-neon-cyan rounded-full" />
            <p className="text-gray-400 text-sm">Actualizando palabras...</p>
            <div className="w-2 h-2 bg-neon-cyan rounded-full" />
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="btn-neon btn-neon-cyan px-6 py-3 text-base font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Check size={18} />
            Continuar con el juego
          </button>

          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className="btn-neon btn-neon-purple px-6 py-3 text-base font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <RefreshCw size={18} />
            Generar nuevas palabras
          </button>

          <button
            onClick={onCancel}
            disabled={isLoading}
            className="btn-neon btn-neon-purple px-6 py-3 text-base font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ChevronLeft size={18} color="#ffffff" strokeWidth={2.6} className="shrink-0" />
            Volver
          </button>
        </div>

        <p className="text-xs text-gray-500 italic">
          Las palabras permanecen en secreto hasta que comience el juego
        </p>
      </motion.div>
    </motion.div>
  );
};

export default CategoryConfirmScreen;
