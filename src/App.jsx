import { useState } from "react";
import confetti from "canvas-confetti";
import { turns } from "./logic/constants";
import { checkWinnerFrom, checkEndGame } from "./logic/board";
import "./App.css";
import { Board } from "./components/Board";

function App() {
  
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem("board");
    return boardFromStorage
      ? JSON.parse(boardFromStorage)
      : Array(9).fill(null)
  })

  const [turn, setTurn] = useState(() => {
    const turnFromStorage = window.localStorage.getItem("turn");
    return turnFromStorage ?? turns.X
  })

  const [winner, setWinner] = useState(null);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(turns.X);
    setWinner(null);

    window.localStorage.removeItem("board");
    window.localStorage.removeItem("turn");
  };

  const updateBoard = (index) => {
    // si ya tiene algo no actualiza
    if (board[index] || winner) return;

    // actualiza el tablero
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    // cambia el turno
    const newTurn = turn === turns.X ? turns.O : turns.X;
    setTurn(newTurn);

    //guardar partida en localStorage
    window.localStorage.setItem("board", JSON.stringify(newBoard));
    window.localStorage.setItem("turn", newTurn);

    // verifica si hay un ganador
    const newWinner = checkWinnerFrom(newBoard);
    if (newWinner) {
      confetti();
      setWinner(newWinner);
    } else if (checkEndGame(newBoard)) {
      setWinner(false); // Indica empate
    }
  };

  return (
    <Board
      board={board}
      turn={turn}
      updateBoard={updateBoard}
      winner={winner}
      resetGame={resetGame}
    />
  );
}

export default App;
