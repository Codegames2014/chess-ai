'use client';

import * as React from 'react';
import { Chess, Square, Piece } from 'chess.js';
import { Chessboard } from './chessboard';
import { GameControls } from './game-controls';
import { MoveHistory } from './move-history';
import { Timers } from './timers';
import { GameOverDialog } from './game-over-dialog';
import { suggestMove } from '@/ai/flows/suggest-move';
import type { GameSettings, HighlightedSquare } from '@/lib/types';
import { Card, CardContent } from '../ui/card';
import { Skeleton } from '../ui/skeleton';

export const ChessGame: React.FC = () => {
  const [game, setGame] = React.useState<Chess | null>(null);
  const [board, setBoard] = React.useState<(Piece | null)[][]>([]);
  const [highlightedSquares, setHighlightedSquares] = React.useState<HighlightedSquare[]>([]);
  const [selectedSquare, setSelectedSquare] = React.useState<Square | null>(null);
  
  const [settings, setSettings] = React.useState<GameSettings>({
    gameMode: 'ai',
    playerColor: 'w',
    timeControl: 10,
  });

  const [gameOver, setGameOver] = React.useState({ isOver: false, status: '' });
  const [isGameActive, setIsGameActive] = React.useState(false);
  const [isAiThinking, setIsAiThinking] = React.useState(false);

  const [timers, setTimers] = React.useState<{ w: number, b: number }>({ w: 600, b: 600 });

  React.useEffect(() => {
    startNewGame(settings);
  }, []);

  const updateBoard = React.useCallback((currentGame: Chess) => {
    setBoard(currentGame.board());
    updateHighlights(currentGame);
  }, []);

  React.useEffect(() => {
    if (game && isGameActive && settings.gameMode === 'ai' && game.turn() !== settings.playerColor && !game.isGameOver()) {
      const makeAiMove = async () => {
        setIsAiThinking(true);
        try {
          const fen = game.fen();
          const result = await suggestMove({ fen });
          
          const newGame = new Chess(game.fen());
          const moveResult = newGame.move(result.move);

          if (moveResult) {
            setGame(newGame);
            updateBoard(newGame);
            checkGameOver(newGame);
          }
        } catch (error) {
          console.error("AI move failed:", error);
        } finally {
          setIsAiThinking(false);
        }
      };
      
      const timeoutId = setTimeout(makeAiMove, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [game, isGameActive, settings, updateBoard]);

  const updateHighlights = (currentGame: Chess) => {
    const highlights: HighlightedSquare[] = [];
    
    // Highlight last move
    const history = currentGame.history({ verbose: true });
    const lastMove = history[history.length - 1];
    if (lastMove) {
      highlights.push({ square: lastMove.from, type: 'last-move' });
      highlights.push({ square: lastMove.to, type: 'last-move' });
    }
    
    // Highlight selected square and legal moves
    if (selectedSquare) {
      highlights.push({ square: selectedSquare, type: 'selected' });
      const moves = currentGame.moves({ square: selectedSquare, verbose: true });
      moves.forEach(move => {
        highlights.push({ square: move.to, type: 'legal' });
      });
    }

    // Highlight king in check
    if (currentGame.isCheck()) {
      const kingPos = currentGame.board().flat().find(p => p?.type === 'k' && p?.color === currentGame.turn());
      if (kingPos) {
        highlights.push({ square: kingPos.square, type: 'check' });
      }
    }
    
    setHighlightedSquares(highlights);
  };
  
  const handleSquareClick = (square: Square) => {
    if (!game || gameOver.isOver || (settings.gameMode === 'ai' && game.turn() !== settings.playerColor)) return;

    if (selectedSquare) {
      const newGame = new Chess(game.fen());
      const move = newGame.move({
        from: selectedSquare,
        to: square,
        promotion: 'q', // auto-promote to queen
      });

      if (move) {
        setGame(newGame);
        updateBoard(newGame);
        setSelectedSquare(null);
        checkGameOver(newGame);
      } else {
        setSelectedSquare(square === selectedSquare ? null : square);
      }
    } else {
      if (game.get(square)?.color === game.turn()) {
        setSelectedSquare(square);
      }
    }
  };
  
  React.useEffect(() => {
    if(game) updateHighlights(game);
  }, [selectedSquare, game]);

  const checkGameOver = (currentGame: Chess) => {
    if (currentGame.isGameOver()) {
      setIsGameActive(false);
      let status = '';
      if (currentGame.isCheckmate()) {
        status = `Checkmate! ${currentGame.turn() === 'w' ? 'Black' : 'White'} wins.`;
      } else if (currentGame.isDraw()) {
        status = 'Draw!';
        if (currentGame.isStalemate()) status = 'Stalemate! Draw.';
        if (currentGame.isThreefoldRepetition()) status = 'Threefold Repetition! Draw.';
        if (currentGame.isInsufficientMaterial()) status = 'Insufficient Material! Draw.';
      }
      setGameOver({ isOver: true, status });
    }
  };

  const startNewGame = (newSettings: GameSettings) => {
    const newGame = new Chess();
    setSettings(newSettings);
    setGame(newGame);
    updateBoard(newGame);
    setGameOver({ isOver: false, status: '' });
    setIsGameActive(true);
    setSelectedSquare(null);
    const timeInSeconds = newSettings.timeControl * 60;
    setTimers({ w: timeInSeconds, b: timeInSeconds });
    if(newSettings.gameMode === 'ai' && newSettings.playerColor === 'b'){
        // AI makes the first move
        const makeAiMove = async () => {
            setIsAiThinking(true);
            try {
              const fen = newGame.fen();
              const result = await suggestMove({ fen });
              newGame.move(result.move);
              setGame(new Chess(newGame.fen()));
              updateBoard(newGame);
            } catch(e) { console.error(e) }
             finally { setIsAiThinking(false) }
        }
        makeAiMove();
    }
  };

  const handleUndo = () => {
    if (game) {
      const newGame = new Chess(game.fen());
      newGame.undo();
      if(settings.gameMode === 'ai') newGame.undo(); // Undo AI move as well
      setGame(newGame);
      updateBoard(newGame);
      setGameOver({ isOver: false, status: '' });
      setIsGameActive(true);
    }
  };

  const handleTimeUp = (player: 'w' | 'b') => {
    if(!gameOver.isOver) {
      setIsGameActive(false);
      setGameOver({
        isOver: true,
        status: `Time's up! ${player === 'w' ? 'Black' : 'White'} wins.`
      });
    }
  }

  if (!game) {
    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
            <div className="w-full lg:w-auto lg:flex-grow flex justify-center">
                <Skeleton className="aspect-square w-full max-w-2xl" />
            </div>
            <div className="w-full lg:max-w-sm space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
      <div className="w-full lg:w-auto lg:flex-grow flex justify-center relative">
        <Chessboard
          board={board}
          onSquareClick={handleSquareClick}
          highlightedSquares={highlightedSquares}
          playerColor={settings.playerColor}
        />
        {isAiThinking && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-lg">
            <div className="text-white text-2xl font-bold font-headline animate-pulse">AI is thinking...</div>
          </div>
        )}
      </div>

      <div className="w-full lg:max-w-sm space-y-4">
        {settings.timeControl > 0 && (
          <Timers
            whiteTime={timers.w}
            blackTime={timers.b}
            currentPlayer={game.turn()}
            isGameActive={isGameActive}
            onTimeUp={handleTimeUp}
            gameMode={settings.gameMode}
            playerColor={settings.playerColor}
          />
        )}
        <MoveHistory history={game.history({ verbose: true })} />
        <GameControls
          onNewGame={startNewGame}
          onUndo={handleUndo}
          pgn={game.pgn()}
          isGameActive={isGameActive}
        />
      </div>

      <GameOverDialog
        isOpen={gameOver.isOver}
        status={gameOver.status}
        onRestart={() => startNewGame(settings)}
      />
    </div>
  );
};
