import { RotateCcw } from 'lucide-react';

interface GameOverlayProps {
  won: boolean;
  gameOver: boolean;
  onRestart: () => void;
}

export const GameOverlay = ({ won, gameOver, onRestart }: GameOverlayProps) => {
  if (!won && !gameOver) return null;

  return (
    <div className="absolute inset-0 bg-white/90 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center z-10">
      <div className="text-center">
        <h2 className={`text-5xl font-bold mb-4 ${won ? 'text-green-600' : 'text-red-600'}`}>
          {won ? 'You Win!' : 'Game Over!'}
        </h2>
        <p className="text-xl text-gray-600 mb-6">
          {won ? 'Congratulations! You reached 2048!' : 'No more moves available.'}
        </p>
        <button
          onClick={onRestart}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg
                     transition-colors duration-200 flex items-center gap-2 mx-auto"
        >
          <RotateCcw size={20} />
          Try Again
        </button>
      </div>
    </div>
  );
};
