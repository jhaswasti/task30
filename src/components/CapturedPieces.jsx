import { PIECE_GLYPHS } from '../chess/board';

export default function CapturedPieces({ capturedByWhite, capturedByBlack }) {
  return (
    <div className="panel">
      <h3>Captured</h3>
      <p>By White: {capturedByWhite.map((p, i) => <span key={i}>{PIECE_GLYPHS[p]}</span>)}</p>
      <p>By Black: {capturedByBlack.map((p, i) => <span key={i}>{PIECE_GLYPHS[p]}</span>)}</p>
    </div>
  );
}