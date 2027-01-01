import { useEffect, useState } from 'react';
import { createInitialBoard } from './chess/board';
import { applyMove, getLegalMoves, hasAnyLegalMove, isKingInCheck } from './chess/rules';
import { formatMoveNotation } from './chess/notation';
import Board from './components/Board';
import Timers from './components/Timers';
import MoveHistory from './components/MoveHistory';
import CapturedPieces from './components/CapturedPieces';
import './App.css';

const INITIAL_SECONDS = 600;

export default function App() {
  const [history, setHistory] = useState(() => [
    {
      board: createInitialBoard(),
      turn: 'w',
      moves: [],
      capturedByWhite: [],
      capturedByBlack: [],
      lastMove: null,
      status: "White's turn",
      gameOver: false,
    },
  ]);
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState('');
  const [whiteTime, setWhiteTime] = useState(INITIAL_SECONDS);
  const [blackTime, setBlackTime] = useState(INITIAL_SECONDS);

  const current = history[history.length - 1];

  useEffect(() => {
    if (current.gameOver) return;
    const id = setInterval(() => {
      if (current.turn === 'w') {
        setWhiteTime((t) => {
          if (t <= 1) {
            setHistory((h) => [...h.slice(0, -1), { ...h[h.length - 1], status: 'Black wins on time!', gameOver: true }]);
            return 0;
          }
          return t - 1;
        });
      } else {
        setBlackTime((t) => {
          if (t <= 1) {
            setHistory((h) => [...h.slice(0, -1), { ...h[h.length - 1], status: 'White wins on time!', gameOver: true }]);
            return 0;
          }
          return t - 1;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [current.turn, current.gameOver]);

  const legalMoves = selected ? getLegalMoves(current.board, selected[0], selected[1]) : [];

  function handleSquareClick(r, c) {
    if (current.gameOver) return;
    setNotice('');

    if (selected) {
      const [sr, sc] = selected;
      if (sr === r && sc === c) {
        setSelected(null);
        return;
      }

      const valid = legalMoves.some(([lr, lc]) => lr === r && lc === c);
      if (valid) {
        const { nextBoard, piece, captured } = applyMove(current.board, sr, sc, r, c);
        const nextTurn = current.turn === 'w' ? 'b' : 'w';
        const inCheck = isKingInCheck(nextBoard, nextTurn);
        const canMove = hasAnyLegalMove(nextBoard, nextTurn);
        const isMate = inCheck && !canMove;
        const isStalemate = !inCheck && !canMove;

        const notation = formatMoveNotation(piece, sr, sc, r, c, captured, inCheck, isMate);
        const status = isMate
          ? `Checkmate! ${current.turn === 'w' ? 'White' : 'Black'} wins.`
          : isStalemate
          ? 'Draw by stalemate.'
          : inCheck
          ? `${nextTurn === 'w' ? 'White' : 'Black'} is in check!`
          : `${nextTurn === 'w' ? 'White' : 'Black'}'s turn`;

        setHistory((h) => [
          ...h,
          {
            board: nextBoard,
            turn: nextTurn,
            moves: [...current.moves, notation],
            capturedByWhite: captured && current.turn === 'w' ? [...current.capturedByWhite, captured] : current.capturedByWhite,
            capturedByBlack: captured && current.turn === 'b' ? [...current.capturedByBlack, captured] : current.capturedByBlack,
            lastMove: { from: [sr, sc], to: [r, c] },
            status,
            gameOver: isMate || isStalemate,
          },
        ]);
        setSelected(null);
        return;
      }

      if (current.board[r][c]?.[0] === current.turn) {
        setSelected([r, c]);
      } else {
        setNotice('Illegal move for the selected piece.');
        setSelected(null);
      }
      return;
    }

    if (current.board[r][c]?.[0] === current.turn) {
      setSelected([r, c]);
    }
  }

  function handleUndo() {
    if (history.length <= 1) return;
    setHistory((h) => h.slice(0, -1));
    setSelected(null);
    setNotice('');
  }

  function handleReset() {
    setHistory([
      {
        board: createInitialBoard(),
        turn: 'w',
        moves: [],
        capturedByWhite: [],
        capturedByBlack: [],
        lastMove: null,
        status: "White's turn",
        gameOver: false,
      },
    ]);
    setSelected(null);
    setNotice('');
    setWhiteTime(INITIAL_SECONDS);
    setBlackTime(INITIAL_SECONDS);
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>React Offline Chess</h1>
        <div className="status">{notice || current.status}</div>
        <div className="actions">
          <button type="button" onClick={handleUndo} disabled={history.length <= 1}>Undo</button>
          <button type="button" onClick={handleReset}>Restart</button>
        </div>
      </header>

      <main className="layout">
        <Board
          board={current.board}
          selected={selected}
          legalMoves={legalMoves}
          lastMove={current.lastMove}
          onSquareClick={handleSquareClick}
        />

        <aside className="sidebar">
          <Timers whiteTime={whiteTime} blackTime={blackTime} turn={current.turn} gameOver={current.gameOver} />
          <CapturedPieces capturedByWhite={current.capturedByWhite} capturedByBlack={current.capturedByBlack} />
          <MoveHistory moves={current.moves} />
        </aside>
      </main>
    </div>
  );
}