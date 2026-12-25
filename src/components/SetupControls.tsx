import { Minus, Plus } from 'lucide-react';
import React from 'react';

interface StepperProps {
  id: string;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  color: string;
  onChange: (value: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ id, label, unit, value, min, max, color, onChange }) => (
  <div className="tile p-5">
    <label htmlFor={id} className="font-display font-semibold text-lg">
      {label}
    </label>
    <div className="flex items-center justify-between my-3">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Quitar ${unit}`}
        className="btn-icon"
      >
        <Minus size={22} />
      </button>
      <span className="text-6xl font-display font-black tabular-nums leading-none" style={{ color }}>
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Agregar ${unit}`}
        className="btn-icon"
      >
        <Plus size={22} />
      </button>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="w-full h-8 cursor-pointer"
      style={{ accentColor: color }}
    />
  </div>
);

interface SetupControlsProps {
  players: number;
  maxPlayers: number;
  minPlayers: number;
  impostors: number;
  maxImpostors: number;
  onPlayersChange: (value: number) => void;
  onImpostorsChange: (value: number) => void;
}

const SetupControls: React.FC<SetupControlsProps> = ({
  players,
  maxPlayers,
  minPlayers,
  impostors,
  maxImpostors,
  onPlayersChange,
  onImpostorsChange,
}) => {
  const normals = players - impostors;

  return (
    <div className="w-full space-y-4">
      <Stepper
        id="players"
        label="Jugadores"
        unit="jugador"
        value={players}
        min={minPlayers}
        max={maxPlayers}
        color="#00d9ff"
        onChange={onPlayersChange}
      />
      <Stepper
        id="impostors"
        label="Impostores"
        unit="impostor"
        value={impostors}
        min={1}
        max={maxImpostors}
        color="#ff6b6b"
        onChange={onImpostorsChange}
      />
      <p className="text-center text-[#c5cbe6]">
        {normals} {normals === 1 ? 'sabe' : 'saben'} la palabra, {impostors}{' '}
        {impostors === 1 ? 'miente' : 'mienten'}
      </p>
    </div>
  );
};

export default SetupControls;
