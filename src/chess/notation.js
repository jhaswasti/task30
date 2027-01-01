import { coordsToAlgebraic } from './board';

export function formatMoveNotation(piece, fromR, fromC, toR, toC, captured, isCheck, isMate) {
  const type = piece[1];
  const dest = coordsToAlgebraic(toR, toC);
  const origin = coordsToAlgebraic(fromR, fromC);

  let text = '';
  if (type === 'P') {
    text = captured ? `${origin[0]}x${dest}` : dest;
  } else {
    text = `${type}${captured ? 'x' : ''}${dest}`;
  }
  if (isMate) return `${text}#`;
  if (isCheck) return `${text}+`;
  return text;
}