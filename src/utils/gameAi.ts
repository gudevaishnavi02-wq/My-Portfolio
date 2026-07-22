// Unbeatable Tic-Tac-Toe AI engine utilizing Minimax algorithm

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

// Helper to check if a player won on any 3x3 board structure
export function checkWin(board: string[][], player: string): boolean {
  const p = player.trim();
  const getCell = (r: number, c: number) => board[r][c].trim();

  // Check rows and columns
  for (let i = 0; i < 3; i++) {
    if (getCell(i, 0) === p && getCell(i, 1) === p && getCell(i, 2) === p) return true;
    if (getCell(0, i) === p && getCell(1, i) === p && getCell(2, i) === p) return true;
  }
  // Check diagonals
  if (getCell(0, 0) === p && getCell(1, 1) === p && getCell(2, 2) === p) return true;
  if (getCell(0, 2) === p && getCell(1, 1) === p && getCell(2, 0) === p) return true;

  return false;
}

// Get indices of winning line if any
export function getWinningLine(board: string[][]): number[][] | null {
  const getCell = (r: number, c: number) => board[r][c].trim();
  const players = ['X', 'O'];

  for (const p of players) {
    // Rows
    for (let r = 0; r < 3; r++) {
      if (getCell(r, 0) === p && getCell(r, 1) === p && getCell(r, 2) === p) {
        return [[r, 0], [r, 1], [r, 2]];
      }
    }
    // Cols
    for (let c = 0; c < 3; c++) {
      if (getCell(0, c) === p && getCell(1, c) === p && getCell(2, c) === p) {
        return [[0, c], [1, c], [2, c]];
      }
    }
    // Diagonals
    if (getCell(0, 0) === p && getCell(1, 1) === p && getCell(2, 2) === p) {
      return [[0, 0], [1, 1], [2, 2]];
    }
    if (getCell(0, 2) === p && getCell(1, 1) === p && getCell(2, 0) === p) {
      return [[0, 2], [1, 1], [2, 0]];
    }
  }
  return null;
}

export function isBoardFull(board: string[][]): boolean {
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c].trim() === '') return false;
    }
  }
  return true;
}

// Minimax scoring algorithm
function minimax(board: string[][], depth: number, isMaximizing: boolean): number {
  if (checkWin(board, 'O')) return 10 - depth;
  if (checkWin(board, 'X')) return depth - 10;
  if (isBoardFull(board)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[r][c].trim() === '') {
          const origValue = board[r][c];
          board[r][c] = 'O';
          const score = minimax(board, depth + 1, false);
          board[r][c] = origValue;
          bestScore = Math.max(score, bestScore);
        }
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[r][c].trim() === '') {
          const origValue = board[r][c];
          board[r][c] = 'X';
          const score = minimax(board, depth + 1, true);
          board[r][c] = origValue;
          bestScore = Math.min(score, bestScore);
        }
      }
    }
    return bestScore;
  }
}

// Decides the AI move based on difficulty
export function getAiMove(board: string[][], difficulty: DifficultyLevel): { r: number, c: number } | null {
  const availableMoves: { r: number; c: number }[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c].trim() === '') {
        availableMoves.push({ r, c });
      }
    }
  }

  if (availableMoves.length === 0) return null;

  // Easy mode: random moves
  if (difficulty === 'easy') {
    const idx = Math.floor(Math.random() * availableMoves.length);
    return availableMoves[idx];
  }

  // Medium mode: can take wins or block user wins, otherwise random
  if (difficulty === 'medium') {
    // 1. Can AI Win now?
    for (const move of availableMoves) {
      const tempBoard = board.map((row, ri) => row.map((cell, ci) => ri === move.r && ci === move.c ? 'O' : cell));
      if (checkWin(tempBoard, 'O')) {
        return move;
      }
    }

    // 2. Can AI Block player 'X' from winning?
    for (const move of availableMoves) {
      const tempBoard = board.map((row, ri) => row.map((cell, ci) => ri === move.r && ci === move.c ? 'X' : cell));
      if (checkWin(tempBoard, 'X')) {
        return move;
      }
    }

    // Otherwise, 50% chance of standard smart move, 50% random
    if (Math.random() > 0.5 && availableMoves.some(m => m.r === 1 && m.c === 1)) {
      return { r: 1, c: 1 }; // Preferred center focus
    }
    const idx = Math.floor(Math.random() * availableMoves.length);
    return availableMoves[idx];
  }

  // Hard mode: Unbeatable minimax
  let bestScore = -Infinity;
  let bestMove = availableMoves[0];

  for (const move of availableMoves) {
    const origValue = board[move.r][move.c];
    board[move.r][move.c] = 'O';
    const score = minimax(board, 0, false);
    board[move.r][move.c] = origValue;
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}
