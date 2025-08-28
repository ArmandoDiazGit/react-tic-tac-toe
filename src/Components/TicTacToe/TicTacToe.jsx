import "./TicTacToe.css";
import circleIcon from "../Assets/circle.png";
import crossIcon from "../Assets/cross.png";
import { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function TicTacToe() {
  function getWinner(board) {
    for (const [a, b, c] of WINNING_LINES) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { player: board[a], line: [a, b, c] };
      }
    }
    return null;
  }

  const [board, setBoard] = useState(Array(9).fill(""));
  const [xIsNext, setXIsNext] = useState(true);

  const result = getWinner(board);
  const isDraw = !result && board.every((v) => v !== "");

  function handleClick(i) {
    if (board[i] || result) return;
    setBoard((prev) => {
      const next = [...prev];
      next[i] = xIsNext ? "X" : "O";
      return next;
    });
    setXIsNext((prev) => !prev);
  }

  function resetGame() {
    setBoard(Array(9).fill(""));
    setXIsNext(true);
  }

  const statusMessage = result
    ? `Winner: ${result.player}`
    : isDraw
    ? "It's a draw!"
    : `Turn: ${xIsNext ? "X" : "O"}`;

  return (
    <div className="container">
      <h1 className="title">Tic Tac Toe</h1>

      <div className="status">{statusMessage}</div>

      <div className="board" role="grid" aria-label="Tic Tac Toe board">
        {board.map((cell, i) => {
          const isWinningCell = result?.line.includes(i);
          return (
            <button
              key={i}
              className={`box ${isWinningCell ? "win" : ""}`}
              onClick={() => handleClick(i)}
              disabled={Boolean(cell) || Boolean(result)}
              aria-label={`cell ${i} ${cell ? `occupied by ${cell}` : "empty"}`}
            >
              {cell === "X" && <img src={crossIcon} className="icon" alt="X" />}
              {cell === "O" && (
                <img src={circleIcon} className="icon" alt="O" />
              )}
            </button>
          );
        })}
      </div>

      <button className="reset-button" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}
export default TicTacToe;
