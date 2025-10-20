import { Board as BoardType } from '../types/game';
import { Tile } from './Tile';

interface GameBoardProps {
  board: BoardType;
  boardSize: number;
}

export const GameBoard = ({ board, boardSize }: GameBoardProps) => {
  const cellSize = boardSize === 4 ? 'w-20 h-20' :
                   boardSize === 5 ? 'w-16 h-16' :
                   'w-14 h-14';

  const containerSize = boardSize === 4 ? 'w-[352px] h-[352px]' :
                        boardSize === 5 ? 'w-[360px] h-[360px]' :
                        'w-[384px] h-[384px]';

  const allTiles = board.flat().filter(tile => tile !== null);

  return (
    <div className={`${containerSize} bg-gray-300 rounded-lg p-2 relative`}>
      <div className={`grid gap-2`} style={{ gridTemplateColumns: `repeat(${boardSize}, 1fr)` }}>
        {Array(boardSize * boardSize).fill(0).map((_, index) => (
          <div
            key={index}
            className={`${cellSize} bg-gray-200 rounded-md`}
          />
        ))}
      </div>

      <div className="absolute top-2 left-2">
        {allTiles.map(tile => (
          <Tile key={tile.id} tile={tile} boardSize={boardSize} />
        ))}
      </div>
    </div>
  );
};
