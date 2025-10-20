import { useState, useCallback, useEffect } from 'react';
import { RotateCcw, Settings } from 'lucide-react';
import { GameBoard } from './components/GameBoard';
import { ScoreBoard } from './components/ScoreBoard';
import { GameOverlay } from './components/GameOverlay';
import { useGameControls } from './hooks/useGameControls';
import { GameState, Direction } from './types/game';
import { initializeGame, move, addRandomTile, canMove, hasWon } from './utils/gameLogic';

function App() {
  const [boardSize, setBoardSize] = useState(4);
  const [gameState, setGameState] = useState<GameState>(() => initializeGame(boardSize));
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('bestScore');
    return saved ? parseInt(saved) : 0;
  });
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (gameState.score > bestScore) {
      setBestScore(gameState.score);
      localStorage.setItem('bestScore', gameState.score.toString());
    }
  }, [gameState.score, bestScore]);

  const handleMove = useCallback((direction: Direction) => {
    if (gameState.gameOver || gameState.won) return;

    const result = move(gameState.board, direction);

    if (!result.moved) return;

    const newBoard = addRandomTile(result.board);
    const newScore = gameState.score + result.score;
    const won = hasWon(newBoard);
    const gameOver = !won && !canMove(newBoard);

    setGameState({
      board: newBoard,
      score: newScore,
      gameOver,
      won,
      boardSize: gameState.boardSize
    });
  }, [gameState]);

  useGameControls({
    onMove: handleMove,
    enabled: !gameState.gameOver && !gameState.won
  });

  const handleRestart = () => {
    setGameState(initializeGame(boardSize));
  };

  const handleBoardSizeChange = (size: number) => {
    setBoardSize(size);
    setGameState(initializeGame(size));
    setShowSettings(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-6xl font-bold text-gray-800 mb-2">2048</h1>
            <p className="text-gray-600 text-sm">
              Join the numbers and get to the <span className="font-bold">2048 tile!</span>
            </p>
          </div>
          <ScoreBoard score={gameState.score} bestScore={bestScore} />
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={handleRestart}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg
                       transition-colors duration-200 flex items-center gap-2"
          >
            <RotateCcw size={18} />
            New Game
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg
                       transition-colors duration-200 flex items-center gap-2"
          >
            <Settings size={18} />
            Board Size
          </button>
        </div>

        {showSettings && (
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Select Board Size</h3>
            <div className="flex gap-2">
              {[4, 5, 6].map(size => (
                <button
                  key={size}
                  onClick={() => handleBoardSizeChange(size)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200
                    ${boardSize === size
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  {size}x{size}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="relative inline-block">
          <GameBoard board={gameState.board} boardSize={gameState.boardSize} />
          <GameOverlay
            won={gameState.won}
            gameOver={gameState.gameOver}
            onRestart={handleRestart}
          />
        </div>

        <div className="mt-6 bg-white rounded-lg shadow-md p-4">
          <h3 className="font-bold text-gray-800 mb-2">How to Play</h3>
          <p className="text-sm text-gray-600 mb-2">
            Use your <span className="font-semibold">arrow keys</span> or <span className="font-semibold">WASD</span> to move the tiles.
            On mobile, <span className="font-semibold">swipe</span> in any direction.
          </p>
          <p className="text-sm text-gray-600">
            When two tiles with the same number touch, they <span className="font-semibold">merge into one</span>!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
