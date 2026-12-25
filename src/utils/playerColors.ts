// Bright enough for dark text on top. Red is left out: it belongs to the impostor.
export const PLAYER_COLORS = [
  '#00d9ff', '#ff5fa2', '#ffd23f', '#3ddc84',
  '#b98cff', '#ff9a3d', '#7fa8ff', '#c6f432',
  '#ff8fd8', '#2fd9c4', '#e8c39e', '#d5dcf0',
];

export const playerColor = (playerNumber: number) =>
  PLAYER_COLORS[(playerNumber - 1) % PLAYER_COLORS.length];
