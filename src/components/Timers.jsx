const fmt = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

export default function Timers({ whiteTime, blackTime, turn, gameOver }) {
  return (
    <div className="timers">
      <div className={`clock ${turn === 'b' && !gameOver ? 'active' : ''}`}>
        <span>Black</span>
        <strong>{fmt(blackTime)}</strong>
      </div>
      <div className={`clock ${turn === 'w' && !gameOver ? 'active' : ''}`}>
        <span>White</span>
        <strong>{fmt(whiteTime)}</strong>
      </div>
    </div>
  );
}