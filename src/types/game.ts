export type Tile = {
  id: string;
  value: number;
  position: { row: number; col: number };
  mergedFrom?: string[];
  isNew?: boolean;
};

export type Board = (Tile | null)[][];

export type Direction = 'up' | 'down' | 'left' | 'right';

export type GameState = {
  board: Board;
  score: number;
  gameOver: boolean;
  won: boolean;
  boardSize: number;
};
