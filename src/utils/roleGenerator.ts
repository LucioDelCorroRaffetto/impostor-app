export type PlayerRole = 'normal' | 'impostor';

export interface GamePlayer {
  id: number;
  role: PlayerRole;
}

export function generateRoles(
  totalPlayers: number,
  impostorCount: number
): GamePlayer[] {
  // Validate inputs
  if (impostorCount <= 0 || impostorCount >= totalPlayers) {
    throw new Error('Invalid impostor count');
  }

  // Create array with role assignments
  const roles: PlayerRole[] = [];

  // Add impostor roles
  for (let i = 0; i < impostorCount; i++) {
    roles.push('impostor');
  }

  // Add normal roles
  for (let i = impostorCount; i < totalPlayers; i++) {
    roles.push('normal');
  }

  // Shuffle the roles using Fisher-Yates algorithm
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }

  // Create player objects with IDs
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
