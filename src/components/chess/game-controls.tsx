import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { RotateCcw, Undo, Download, Settings } from 'lucide-react';
import type { GameSettings } from '@/lib/types';

interface GameControlsProps {
  onNewGame: (settings: GameSettings) => void;
  onUndo: () => void;
  pgn: string;
  isGameActive: boolean;
}

const timeOptions = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];

export const GameControls: React.FC<GameControlsProps> = ({ onNewGame, onUndo, pgn, isGameActive }) => {
  const { toast } = useToast();
  const [settings, setSettings] = React.useState<GameSettings>({
    gameMode: 'human',
    playerColor: 'w',
    timeControl: 10,
  });
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const handleExportPGN = () => {
    navigator.clipboard.writeText(pgn).then(
      () => {
        toast({
          title: 'Success!',
          description: 'PGN copied to clipboard.',
        });
      },
      () => {
        toast({
          title: 'Error',
          description: 'Could not copy PGN to clipboard.',
          variant: 'destructive',
        });
      }
    );
  };

  const handleStartGame = () => {
    onNewGame(settings);
    setIsDialogOpen(false);
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" /> New Game
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-headline">New Game Settings</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label>Game Mode</Label>
                  <RadioGroup
                    value={settings.gameMode}
                    onValueChange={(value: 'human' | 'ai') => setSettings(s => ({ ...s, gameMode: value }))}
                    className="flex gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="human" id="human" />
                      <Label htmlFor="human">vs Human</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ai" id="ai" />
                      <Label htmlFor="ai">vs AI</Label>
                    </div>
                  </RadioGroup>
                </div>
                {settings.gameMode === 'ai' && (
                   <div className="space-y-2">
                   <Label>Your Color</Label>
                   <RadioGroup
                     value={settings.playerColor}
                     onValueChange={(value: 'w' | 'b') => setSettings(s => ({ ...s, playerColor: value }))}
                     className="flex gap-4"
                   >
                     <div className="flex items-center space-x-2">
                       <RadioGroupItem value="w" id="white" />
                       <Label htmlFor="white">White</Label>
                     </div>
                     <div className="flex items-center space-x-2">
                       <RadioGroupItem value="b" id="black" />
                       <Label htmlFor="black">Black</Label>
                     </div>
                   </RadioGroup>
                 </div>
                )}
                <div className="space-y-2">
                    <Label htmlFor="time-control">Time Control (minutes)</Label>
                    <Select
                        value={String(settings.timeControl)}
                        onValueChange={(value) => setSettings(s => ({...s, timeControl: Number(value)}))}
                    >
                        <SelectTrigger id="time-control">
                            <SelectValue placeholder="Select time..." />
                        </SelectTrigger>
                        <SelectContent>
                            {timeOptions.map(time => (
                                <SelectItem key={time} value={String(time)}>
                                    {time === 0 ? 'No Timer' : `${time} minutes`}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                </DialogClose>
                <Button onClick={handleStartGame}>Start Game</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button onClick={onUndo} variant="outline" disabled={!isGameActive}>
            <Undo className="mr-2 h-4 w-4" /> Undo
          </Button>

          <Button onClick={handleExportPGN} variant="outline" className="col-span-2">
            <Download className="mr-2 h-4 w-4" /> Export PGN
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
