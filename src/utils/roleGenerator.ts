export type PlayerRole = 'normal' | 'impostor';

export interface GamePlayer {
  id: number;
  role: PlayerRole;
}

export function generateRoles(
  totalPlayers: number,
  impostorCount: number
): GamePlayer[] {
  if (impostorCount <= 0 || impostorCount >= totalPlayers) {
    throw new Error('Invalid impostor count');
  }

  const roles: PlayerRole[] = [];

  for (let i = 0; i < impostorCount; i++) {
    roles.push('impostor');
  }

  for (let i = impostorCount; i < totalPlayers; i++) {
    roles.push('normal');
  }

  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }

  return roles.map((role, index) => ({
    id: index + 1,
    role,
  }));
}

export function getImpostorIndices(players: GamePlayer[]): number[] {
  return players
    .map((player, index) => (player.role === 'impostor' ? index : -1))
    .filter(index => index !== -1);
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
