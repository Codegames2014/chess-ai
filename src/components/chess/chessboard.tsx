import * as React from 'react';
import type { Square, Piece } from 'chess.js';
import { cn } from '@/lib/utils';
import type { HighlightedSquare } from '@/lib/types';
import { PieceIcon } from './piece-icons';

interface ChessboardProps {
  board: (Piece | null)[][];
  onSquareClick: (square: Square) => void;
  highlightedSquares: HighlightedSquare[];
  playerColor: 'w' | 'b';
}

const files: ('a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h')[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks: ('1' | '2' | '3' | '4' | '5' | '6' | '7' | '8')[] = ['1', '2', '3', '4', '5', '6', '7', '8'];

const getSquareColor = (row: number, col: number) => {
  return (row + col) % 2 === 0 ? 'bg-primary/20' : 'bg-primary/50';
};

const getHighlightColor = (type: HighlightedSquare['type']): string => {
  switch (type) {
    case 'selected':
      return 'bg-accent/70';
    case 'legal':
      return 'bg-accent/40';
    case 'last-move':
      return 'bg-accent/50';
    case 'check':
      return 'bg-red-500/70';
    default:
      return '';
  }
};

export const Chessboard: React.FC<ChessboardProps> = ({ board, onSquareClick, highlightedSquares, playerColor }) => {
  const boardRanks = playerColor === 'w' ? [...ranks].reverse() : ranks;
  const boardFiles = playerColor === 'w' ? files : [...files].reverse();

  return (
    <div className="aspect-square w-full max-w-2xl mx-auto shadow-2xl rounded-lg overflow-hidden">
      <div className="grid grid-cols-8 grid-rows-8 w-full h-full">
        {boardRanks.map((rank, rowIndex) =>
          boardFiles.map((file, colIndex) => {
            const square = `${file}${rank}` as Square;
            const piece = board[playerColor === 'w' ? 7 - rowIndex : rowIndex][playerColor === 'w' ? colIndex : 7 - colIndex];
            
            const highlight = highlightedSquares.find(h => h.square === square);
            
            const isLegalMoveTarget = highlightedSquares.some(h => h.square === square && h.type === 'legal');

            return (
              <div
                key={square}
                onClick={() => onSquareClick(square)}
                className={cn(
                  'relative flex justify-center items-center cursor-pointer',
                  getSquareColor(rowIndex, colIndex)
                )}
              >
                {highlight && (
                  <div
                    className={cn(
                      'absolute inset-0 z-10',
                      getHighlightColor(highlight.type),
                       highlight.type === 'check' ? 'rounded-full scale-110' : ''
                    )}
                  />
                )}
                
                {isLegalMoveTarget && !piece && (
                    <div className="w-1/3 h-1/3 rounded-full bg-accent/40 z-20" />
                )}

                {piece && (
                  <div className="relative z-20 w-full h-full flex items-center justify-center transition-transform duration-100 ease-in-out">
                    <PieceIcon piece={piece} />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
