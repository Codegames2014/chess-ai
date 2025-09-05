import * as React from 'react';
import type { Player } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Bot } from 'lucide-react';

interface TimersProps {
  whiteTime: number;
  blackTime: number;
  currentPlayer: Player;
  isGameActive: boolean;
  onTimeUp: (player: Player) => void;
  gameMode: 'human' | 'ai';
  playerColor: Player;
}

const formatTime = (timeInSeconds: number) => {
  if (timeInSeconds < 0) timeInSeconds = 0;
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

const PlayerDisplay: React.FC<{
  name: string;
  time: number;
  isActive: boolean;
  isAi: boolean;
}> = ({ name, time, isActive, isAi }) => {
  return (
    <Card className={isActive ? 'border-accent' : ''}>
      <CardContent className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className={isActive ? 'bg-accent text-accent-foreground' : ''}>
              {isAi ? <Bot /> : <User />}
            </AvatarFallback>
          </Avatar>
          <span className="font-semibold text-lg">{name}</span>
        </div>
        <div className="font-mono text-2xl font-bold bg-muted px-3 py-1 rounded-md">
          {formatTime(time)}
        </div>
      </CardContent>
    </Card>
  );
};

export const Timers: React.FC<TimersProps> = ({
  whiteTime,
  blackTime,
  currentPlayer,
  isGameActive,
  onTimeUp,
  gameMode,
  playerColor,
}) => {
  const [wTime, setWTime] = React.useState(whiteTime);
  const [bTime, setBTime] = React.useState(blackTime);

  React.useEffect(() => {
    setWTime(whiteTime);
    setBTime(blackTime);
  }, [whiteTime, blackTime]);

  React.useEffect(() => {
    if (!isGameActive) return;

    const timer = setInterval(() => {
      if (currentPlayer === 'w') {
        setWTime(prev => {
          if (prev <= 1) {
            onTimeUp('w');
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setBTime(prev => {
          if (prev <= 1) {
            onTimeUp('b');
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentPlayer, isGameActive, onTimeUp]);

  const topPlayerIsWhite = playerColor === 'w';
  
  const whitePlayerName = gameMode === 'ai' && playerColor === 'b' ? 'AI' : 'White';
  const blackPlayerName = gameMode === 'ai' && playerColor === 'w' ? 'AI' : 'Black';

  const whiteIsAi = gameMode === 'ai' && playerColor === 'b';
  const blackIsAi = gameMode === 'ai' && playerColor === 'w';

  const topPlayer = topPlayerIsWhite ? 
    { name: whitePlayerName, time: wTime, isActive: currentPlayer === 'w', isAi: whiteIsAi } : 
    { name: blackPlayerName, time: bTime, isActive: currentPlayer === 'b', isAi: blackIsAi };

  const bottomPlayer = topPlayerIsWhite ? 
    { name: blackPlayerName, time: bTime, isActive: currentPlayer === 'b', isAi: blackIsAi } : 
    { name: whitePlayerName, time: wTime, isActive: currentPlayer === 'w', isAi: whiteIsAi };


  return (
    <div className="space-y-4">
      <PlayerDisplay name={bottomPlayer.name} time={bottomPlayer.time} isActive={bottomPlayer.isActive} isAi={bottomPlayer.isAi} />
      <PlayerDisplay name={topPlayer.name} time={topPlayer.time} isActive={topPlayer.isActive} isAi={topPlayer.isAi} />
    </div>
  );
};
