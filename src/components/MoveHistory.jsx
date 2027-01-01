export default function MoveHistory({ moves }) {
  return (
    <div className="panel">
      <h3>Moves</h3>
      <ol className="move-list">
        {Array.from({ length: Math.ceil(moves.length / 2) }, (_, i) => (
          <li key={i}>
            <span>{moves[i * 2] || ''}</span>
            <span>{moves[i * 2 + 1] || ''}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}