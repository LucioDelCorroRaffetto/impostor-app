import { motion } from 'framer-motion';
import React, { useState, useMemo } from 'react';
import AmongUsCharacter from '../components/AmongUsCharacter';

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

const RULES = [
  ['Elegí una categoría', 'Es el tema de las palabras'],
  ['Configurá la partida', 'Cuántos juegan y cuántos impostores hay'],
  ['Pasen el teléfono', 'Cada uno mira su rol a solas'],
  ['Den pistas', 'El impostor disimula e intenta adivinar la palabra'],
];

interface HomeScreenProps {
  onPlayClick: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onPlayClick }) => {
  const [showRules, setShowRules] = useState(false);
  const orbs = useMemo(() => generateOrbs(5), []);

  return (
    <div className="space-bg screen flex justify-center overflow-hidden">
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
        className="w-full max-w-md flex flex-col"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Crew and title */}
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
          <motion.div
            className="flex items-end justify-center mb-6"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <AmongUsCharacter color="#00d9ff" size={88} design="neon" className="-mr-4" />
            <AmongUsCharacter color="#ff3b3b" size={132} variant="impostor" design="neon" className="relative z-10" />
            <AmongUsCharacter color="#b900ff" size={88} design="neon" className="-ml-2" />
          </motion.div>
          <h1 className="font-display font-black leading-none text-5xl sm:text-6xl">
            <span className="block text-neon-pink">EL</span>
            <span className="block text-transparent bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text">
              IMPOSTOR
            </span>
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={onPlayClick} className="btn-neon btn-neon-pink w-full text-xl">
            Jugar
          </button>
          <button onClick={() => setShowRules(true)} className="btn-neon btn-ghost w-full">
            Reglas
          </button>
        </div>

        {/* Rules Modal */}
        {showRules && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 text-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRules(false)}
          >
            <motion.div
              className="modal-card"
              role="dialog"
              aria-label="Cómo jugar"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring' }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">Cómo jugar</h2>
              <ol className="space-y-4">
                {RULES.map(([title, detail], index) => (
                  <li key={title} className="flex gap-3">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-neon-cyan text-space-darker font-display font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-display font-semibold">{title}</p>
                      <p className="text-sm text-[#c5cbe6]">{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm font-semibold text-neon-yellow">
                Ojo: los que saben la palabra no pueden decirla.
              </p>
              <button onClick={() => setShowRules(false)} className="btn-neon btn-neon-pink w-full mt-6">
                Entendido
              </button>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default HomeScreen;
