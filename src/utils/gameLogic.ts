import { Board, Tile, Direction, GameState } from '../types/game';

export const createEmptyBoard = (size: number): Board => {
  return Array(size).fill(null).map(() => Array(size).fill(null));
};

export const getEmptyPositions = (board: Board): { row: number; col: number }[] => {
  const empty: { row: number; col: number }[] = [];
  board.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (!cell) {
        empty.push({ row: rowIndex, col: colIndex });
      }
    });
  });
  return empty;
};

export const addRandomTile = (board: Board): Board => {
  const empty = getEmptyPositions(board);
  if (empty.length === 0) return board;

  const { row, col } = empty[Math.floor(Math.random() * empty.length)];
  const value = Math.random() < 0.9 ? 2 : 4;

  const newBoard = board.map(r => [...r]);
  newBoard[row][col] = {
    id: `${Date.now()}-${Math.random()}`,
    value,
    position: { row, col },
    isNew: true
  };

  return newBoard;
};

export const initializeGame = (size: number): GameState => {
  let board = createEmptyBoard(size);
  board = addRandomTile(board);
  board = addRandomTile(board);

  return {
    board,
    score: 0,
    gameOver: false,
    won: false,
    boardSize: size
  };
};

const moveLeft = (board: Board): { board: Board; score: number; moved: boolean } => {
  const size = board.length;
  const newBoard = createEmptyBoard(size);
  let totalScore = 0;
  let anyMoved = false;

  for (let row = 0; row < size; row++) {
    const tiles: Tile[] = [];

    // Collect non-empty tiles from left to right
    for (let col = 0; col < size; col++) {
      if (board[row][col]) {
        tiles.push(board[row][col]!);
      }
    }

    let col = 0;
    let i = 0;

    while (i < tiles.length) {
      const currentTile = tiles[i];

      // Check if we can merge with next tile
      if (i + 1 < tiles.length && currentTile.value === tiles[i + 1].value) {
        // Merge tiles
        const mergedValue = currentTile.value * 2;
        newBoard[row][col] = {
          id: `${Date.now()}-${Math.random()}-${row}-${col}`,
          value: mergedValue,
          position: { row, col },
          mergedFrom: [currentTile.id, tiles[i + 1].id]
        };
        totalScore += mergedValue;
        anyMoved = true;
        i += 2;
        col++;
      } else {
        // Move tile without merging
        if (currentTile.position.row !== row || currentTile.position.col !== col) {
          anyMoved = true;
        }
        newBoard[row][col] = {
          ...currentTile,
          position: { row, col }
        };
        i++;
        col++;
      }
    }
  }

  return { board: newBoard, score: totalScore, moved: anyMoved };
};

const moveRight = (board: Board): { board: Board; score: number; moved: boolean } => {
  const size = board.length;
  const newBoard = createEmptyBoard(size);
  let totalScore = 0;
  let anyMoved = false;

  for (let row = 0; row < size; row++) {
    const tiles: Tile[] = [];

    // Collect non-empty tiles from right to left
    for (let col = size - 1; col >= 0; col--) {
      if (board[row][col]) {
        tiles.push(board[row][col]!);
      }
    }

    let col = size - 1;
    let i = 0;

    while (i < tiles.length) {
      const currentTile = tiles[i];

      // Check if we can merge with next tile
      if (i + 1 < tiles.length && currentTile.value === tiles[i + 1].value) {
        // Merge tiles
        const mergedValue = currentTile.value * 2;
        newBoard[row][col] = {
          id: `${Date.now()}-${Math.random()}-${row}-${col}`,
          value: mergedValue,
          position: { row, col },
          mergedFrom: [currentTile.id, tiles[i + 1].id]
        };
        totalScore += mergedValue;
        anyMoved = true;
        i += 2;
        col--;
      } else {
        // Move tile without merging
        if (currentTile.position.row !== row || currentTile.position.col !== col) {
          anyMoved = true;
        }
        newBoard[row][col] = {
          ...currentTile,
          position: { row, col }
        };
        i++;
        col--;
      }
    }
  }

  return { board: newBoard, score: totalScore, moved: anyMoved };
};

const moveUp = (board: Board): { board: Board; score: number; moved: boolean } => {
  const size = board.length;
  const newBoard = createEmptyBoard(size);
  let totalScore = 0;
  let anyMoved = false;

  for (let col = 0; col < size; col++) {
    const tiles: Tile[] = [];

    // Collect non-empty tiles from top to bottom
    for (let row = 0; row < size; row++) {
      if (board[row][col]) {
        tiles.push(board[row][col]!);
      }
    }

    let row = 0;
    let i = 0;

    while (i < tiles.length) {
      const currentTile = tiles[i];

      // Check if we can merge with next tile
      if (i + 1 < tiles.length && currentTile.value === tiles[i + 1].value) {
        // Merge tiles
        const mergedValue = currentTile.value * 2;
        newBoard[row][col] = {
          id: `${Date.now()}-${Math.random()}-${row}-${col}`,
          value: mergedValue,
          position: { row, col },
          mergedFrom: [currentTile.id, tiles[i + 1].id]
        };
        totalScore += mergedValue;
        anyMoved = true;
        i += 2;
        row++;
      } else {
        // Move tile without merging
        if (currentTile.position.row !== row || currentTile.position.col !== col) {
          anyMoved = true;
        }
        newBoard[row][col] = {
          ...currentTile,
          position: { row, col }
        };
        i++;
        row++;
      }
    }
  }

  return { board: newBoard, score: totalScore, moved: anyMoved };
};

const moveDown = (board: Board): { board: Board; score: number; moved: boolean } => {
  const size = board.length;
  const newBoard = createEmptyBoard(size);
  let totalScore = 0;
  let anyMoved = false;

  for (let col = 0; col < size; col++) {
    const tiles: Tile[] = [];

    // Collect non-empty tiles from bottom to top
    for (let row = size - 1; row >= 0; row--) {
      if (board[row][col]) {
        tiles.push(board[row][col]!);
      }
    }

    let row = size - 1;
    let i = 0;

    while (i < tiles.length) {
      const currentTile = tiles[i];

      // Check if we can merge with next tile
      if (i + 1 < tiles.length && currentTile.value === tiles[i + 1].value) {
        // Merge tiles
        const mergedValue = currentTile.value * 2;
        newBoard[row][col] = {
          id: `${Date.now()}-${Math.random()}-${row}-${col}`,
          value: mergedValue,
          position: { row, col },
          mergedFrom: [currentTile.id, tiles[i + 1].id]
        };
        totalScore += mergedValue;
        anyMoved = true;
        i += 2;
        row--;
      } else {
        // Move tile without merging
        if (currentTile.position.row !== row || currentTile.position.col !== col) {
          anyMoved = true;
        }
        newBoard[row][col] = {
          ...currentTile,
          position: { row, col }
        };
        i++;
        row--;
      }
    }
  }

  return { board: newBoard, score: totalScore, moved: anyMoved };
};

export const move = (board: Board, direction: Direction): { board: Board; score: number; moved: boolean } => {
  switch (direction) {
    case 'left':
      return moveLeft(board);
    case 'right':
      return moveRight(board);
    case 'up':
      return moveUp(board);
    case 'down':
      return moveDown(board);
    default:
      return { board, score: 0, moved: false };
  }
};

export const canMove = (board: Board): boolean => {
  if (getEmptyPositions(board).length > 0) return true;

  const size = board.length;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const current = board[row][col];
      if (!current) continue;

      if (col < size - 1 && board[row][col + 1]?.value === current.value) return true;
      if (row < size - 1 && board[row + 1][col]?.value === current.value) return true;
    }
  }

  return false;
};

export const hasWon = (board: Board): boolean => {
  return board.some(row => row.some(cell => cell?.value === 2048));
};
