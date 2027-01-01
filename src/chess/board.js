export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export const PIECE_GLYPHS = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟',
};

export function createInitialBoard() {
  const empty = () => Array(8).fill(null);
  const board = Array.from({ length: 8 }, empty);

  const backRank = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
  for (let c = 0; c < 8; c++) {
    board[0][c] = `b${backRank[c]}`;
    board[1][c] = 'bP';
    board[6][c] = 'wP';
    board[7][c] = `w${backRank[c]}`;
  }
  return board;
}

export function cloneBoard(board) {
  return board.map((row) => [...row]);
}

export function coordsToAlgebraic(r, c) {
  return `${FILES[c]}${8 - r}`;
}