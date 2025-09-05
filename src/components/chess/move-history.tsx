import * as React from 'react';
import type { Move as ChessMove } from 'chess.js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface MoveHistoryProps {
  history: ChessMove[];
}

export const MoveHistory: React.FC<MoveHistoryProps> = ({ history }) => {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [history]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Move History</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-48 w-full font-mono" ref={scrollAreaRef}>
          <div className="grid grid-cols-[auto_1fr_1fr] gap-x-4 gap-y-1 text-sm">
            {history.reduce((acc, move, index) => {
              if (index % 2 === 0) {
                const moveNumber = Math.floor(index / 2) + 1;
                const blackMove = history[index + 1];
                acc.push(
                  <React.Fragment key={moveNumber}>
                    <div className="text-right text-muted-foreground">{moveNumber}.</div>
                    <div>{move.san}</div>
                    <div>{blackMove ? blackMove.san : ''}</div>
                  </React.Fragment>
                );
              }
              return acc;
            }, [] as React.ReactNode[])}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
