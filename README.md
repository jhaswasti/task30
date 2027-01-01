# 2-Player Offline Chess Game (React + Vite)

A pure React + Vite implementation of an offline 2-player chess game built without any external chess libraries.

## Features
- 8x8 chess board with standard initial piece placement
- Turn-based gameplay for White and Black
- Legal move validation and illegal-move notifications
- Check, checkmate, and stalemate detection
- Countdown timers for both players (inactive player's timer pauses automatically)
- Move history in algebraic-style notation
- Captured pieces tracker
- Undo last move and restart game controls

## Tech Stack
- React (Vite)
- JavaScript (ES Modules)
- CSS

## Project Structure
```text
src/
  chess/
    board.js
    rules.js
    notation.js
  components/
    Board.jsx
    Timers.jsx
    MoveHistory.jsx
    CapturedPieces.jsx
  App.jsx
  App.css
## Setup & Run Locally:
-  npm install
-  npm run dev
## Build for Production:
- npm run build