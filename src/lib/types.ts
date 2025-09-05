import type { Square, PieceSymbol, SIDES } from 'chess.js';

export type GameMode = 'human' | 'ai';
export type Player = typeof SIDES[number]; // 'w' | 'b'

export interface Move {
  from: Square;
  to: Square;
  promotion?: Exclude<PieceSymbol, 'p' | 'k'>;
}

export type HighlightedSquareType = 'selected' | 'legal' | 'last-move' | 'check';

export interface HighlightedSquare {
  square: Square;
  type: HighlightedSquareType;
}

export interface GameSettings {
  gameMode: GameMode;
  playerColor: Player;
  timeControl: number; // in minutes, 0 for no timer
}
