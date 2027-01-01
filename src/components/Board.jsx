import { PIECE_GLYPHS } from '../chess/board';

export default function Board({ board, selected, legalMoves, lastMove, onSquareClick }) {
  const isLegal = (r, c) => legalMoves.some(([lr, lc]) => lr === r && lc === c);
  const isLast = (r, c) =>
    lastMove && ((lastMove.from[0] === r && lastMove.from[1] === c) || (lastMove.to[0] === r && lastMove.to[1] === c));

  return (
    <div className="board">
      {board.map((row, r) =>
        row.map((piece, c) => {
          const dark = (r + c) % 2 === 1;
          const active = selected && selected[0] === r && selected[1] === c;
          const legal = isLegal(r, c);
          return (
            <button
              key={`${r}-${c}`}
              type="button"
              className={`square ${dark ? 'dark' : 'light'} ${active ? 'selected' : ''} ${
                isLast(r, c) ? 'last-move' : ''
              }`}
              onClick={() => onSquareClick(r, c)}
            >
              {legal && <span className="legal-dot" />}
              {piece && <span className={`piece ${piece[0] === 'w' ? 'white' : 'black'}`}>{PIECE_GLYPHS[piece]}</span>}
            </button>
          );
        })
      )}
    </div>
  );
}