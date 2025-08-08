import { useState } from 'react';
import Board from './components/Board';
import './App.css';

function App() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    
    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: [a, b, c] };
      }
    }
    return null;
  };

  const winner = calculateWinner(squares);
  const status = winner
    ? `Ganador: ${winner.winner}`
    : squares.every(square => square)
    ? "Empate!"
    : `Siguiente jugador: ${isXNext ? 'X' : 'O'}`;

  const handleClick = (i: number) => {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }

    const newSquares = squares.slice();
    newSquares[i] = isXNext ? 'X' : 'O';
    setSquares(newSquares);
    setIsXNext(!isXNext);

    // Verificar si hay ganador después de actualizar el tablero
    const result = calculateWinner(newSquares);
    if (result) {
      setScores(prev => ({
        ...prev,
        [result.winner]: prev[result.winner as keyof typeof prev] + 1
      }));
    }
  };

  const handleReset = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
  };

  const handleResetScores = () => {
    setScores({ X: 0, O: 0 });
  };

  return (
    <div className="game">
      <h1>Tres en Raya</h1>
      <div className="game-content">
        <div className="score-board">
          <h2>Marcador</h2>
          <div className="scores">
            <div className={`score-card ${isXNext ? 'active' : ''}`}>
              <div className="player-symbol x">X</div>
              <div className="score-value">{scores.X}</div>
            </div>
            <div className={`score-card ${!isXNext ? 'active' : ''}`}>
              <div className="player-symbol o">O</div>
              <div className="score-value">{scores.O}</div>
            </div>
          </div>
          <button className="reset-scores-button" onClick={handleResetScores}>
            Reiniciar Marcador
          </button>
        </div>
        <div className="game-main">
          <div className="game-board">
            <Board
              squares={squares}
              onClick={handleClick}
              winningLine={winner ? winner.line : null}
            />
          </div>
          <div className="game-info">
            <div className="status">{status}</div>
            <button className="reset-button" onClick={handleReset}>
              Reiniciar Juego
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
