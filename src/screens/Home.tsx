import { motion } from 'framer-motion';
import React, { useState, useMemo } from 'react';
import { Zap } from 'lucide-react';

interface FloatingOrb {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

function generateOrbs(count: number): FloatingOrb[] {
  const colors = ['rgba(255,0,110,0.15)', 'rgba(0,217,255,0.12)', 'rgba(185,0,255,0.10)'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 80 + Math.random() * 120,
    color: colors[i % colors.length],
    duration: 6 + Math.random() * 8,
    delay: Math.random() * 4,
  }));
}

interface HomeScreenProps {
  onPlayClick: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onPlayClick }) => {
  const [showRules, setShowRules] = useState(false);
  const orbs = useMemo(() => generateOrbs(5), []);

  return (
    <div className="space-bg min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating ambient orbs */}
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(20px)',
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Title */}
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            animate={{
              y: [0, -10, 0],
              textShadow: [
                '0 0 20px rgba(255, 0, 110, 0.5)',
                '0 0 40px rgba(255, 0, 110, 1)',
                '0 0 20px rgba(255, 0, 110, 0.5)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-black mb-3 sm:mb-4"
          >
            <span className="text-neon-pink">EL</span>
            <br />
            <span className="text-transparent bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text">
              IMPOSTOR
            </span>
          </motion.div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs sm:text-sm md:text-base text-white/70 font-display tracking-widest"
          >
            🎮 PARTY GAME 🎮
          </motion.p>
        </div>

        {/* Decorative element */}
        <motion.div
          className="flex justify-center gap-2 mb-8 sm:mb-12"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Zap className="text-neon-pink size-6 sm:size-8 md:size-8" />
          <Zap className="text-neon-cyan size-6 sm:size-8 md:size-8" />
          <Zap className="text-neon-purple size-6 sm:size-8 md:size-8" />
        </motion.div>

        {/* Play button */}
        <motion.button
          onClick={onPlayClick}
          className="btn-neon btn-neon-pink w-full mb-4 py-4 sm:py-5 text-lg sm:text-xl md:text-2xl"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          ¡JUGAR!
        </motion.button>

        {/* Rules button */}
        <motion.button
          onClick={() => setShowRules(!showRules)}
          className="btn-neon btn-neon-cyan w-full py-4 sm:py-5 text-base sm:text-lg md:text-xl"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          Reglas
        </motion.button>

        {/* Rules Modal */}
        {showRules && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRules(false)}
          >
            <motion.div
              className="card-glow-cyan max-w-md max-h-[80vh] sm:max-h-96 overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring' }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-neon-cyan mb-3 sm:mb-4">
                Cómo Jugar
              </h2>
              <div className="space-y-2 sm:space-y-3 text-white/90 text-xs sm:text-sm">
                <div>
                  <p className="font-bold text-neon-cyan text-xs sm:text-sm">1️⃣ Selecciona una categoría</p>
                  <p className="text-xs opacity-75">Elige el tema de las palabras</p>
                </div>
                <div>
                  <p className="font-bold text-neon-cyan text-xs sm:text-sm">2️⃣ Configura el juego</p>
                  <p className="text-xs opacity-75">Define # jugadores e impostores</p>
                </div>
                <div>
                  <p className="font-bold text-neon-cyan text-xs sm:text-sm">3️⃣ Revela roles</p>
                  <p className="text-xs opacity-75">Cada jugador ve su rol en el teléfono</p>
                </div>
                <div>
                  <p className="font-bold text-neon-cyan text-xs sm:text-sm">4️⃣ Juega</p>
                  <p className="text-xs opacity-75">
                    Normales dan pistas. Impostores adivinan la palabra.
                  </p>
                </div>
                <div className="bg-neon-yellow/10 p-2 sm:p-3 rounded-lg border border-neon-yellow/30 mt-3 sm:mt-4">
                  <p className="font-bold text-neon-yellow text-xs">
                    💡 TIP: ¡Los jugadores normales no pueden decir la palabra!
                  </p>
                </div>
              </div>
              <motion.button
                onClick={() => setShowRules(false)}
                className="btn-neon btn-neon-pink w-full mt-4 sm:mt-6 py-3 sm:py-4 text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Entendido
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default HomeScreen;
