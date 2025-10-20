import { Tile as TileType } from '../types/game';

interface TileProps {
  tile: TileType;
  boardSize: number;
}

const getTileColor = (value: number): string => {
  const colors: Record<number, string> = {
    2: 'bg-amber-100 text-gray-800',
    4: 'bg-amber-200 text-gray-800',
    8: 'bg-orange-400 text-white',
    16: 'bg-orange-500 text-white',
    32: 'bg-orange-600 text-white',
    64: 'bg-red-500 text-white',
    128: 'bg-yellow-400 text-white',
    256: 'bg-yellow-500 text-white',
    512: 'bg-yellow-600 text-white',
    1024: 'bg-yellow-700 text-white',
    2048: 'bg-yellow-800 text-white',
  };

  return colors[value] || 'bg-gray-800 text-white';
};

export const Tile = ({ tile, boardSize }: TileProps) => {
  const size = boardSize === 4 ? 'w-20 h-20 text-3xl' :
               boardSize === 5 ? 'w-16 h-16 text-2xl' :
               'w-14 h-14 text-xl';

  return (
    <div
      className={`${size} ${getTileColor(tile.value)}
        font-bold rounded-lg flex items-center justify-center
        shadow-md transition-all duration-150
        ${tile.isNew ? 'animate-[scale-in_0.2s_ease-out]' : ''}
        ${tile.mergedFrom ? 'animate-[pop_0.2s_ease-out]' : ''}
      `}
      style={{
        position: 'absolute',
        top: `${tile.position.row * (boardSize === 4 ? 88 : boardSize === 5 ? 72 : 64)}px`,
        left: `${tile.position.col * (boardSize === 4 ? 88 : boardSize === 5 ? 72 : 64)}px`,
        transition: 'all 0.15s ease-in-out',
      }}
    >
      {tile.value}
    </div>
  );
};
