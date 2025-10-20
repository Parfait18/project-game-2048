interface ScoreBoardProps {
  score: number;
  bestScore: number;
}

export const ScoreBoard = ({ score, bestScore }: ScoreBoardProps) => {
  return (
    <div className="flex gap-4">
      <div className="bg-gray-300 rounded-lg px-6 py-3 min-w-[100px]">
        <div className="text-sm font-semibold text-gray-600 uppercase">Score</div>
        <div className="text-2xl font-bold text-gray-800">{score}</div>
      </div>
      <div className="bg-gray-300 rounded-lg px-6 py-3 min-w-[100px]">
        <div className="text-sm font-semibold text-gray-600 uppercase">Best</div>
        <div className="text-2xl font-bold text-gray-800">{bestScore}</div>
      </div>
    </div>
  );
};
