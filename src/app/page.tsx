'use client';

import { ChessGame } from '@/components/chess/chess-game';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-body">
      <div className="container mx-auto p-4">
        <header className="text-center my-6">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Chess AI
          </h1>
          <p className="text-muted-foreground mt-2">
            Play against a friend or test your skills against our AI.
          </p>
        </header>
        <ChessGame />
      </div>
    </main>
  );
}
