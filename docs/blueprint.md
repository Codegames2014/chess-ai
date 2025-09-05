# **App Name**: Chess AI

## Core Features:

- Two-Player Mode: Local two-player chess mode for human vs. human gameplay.
- AI Opponent: Play against a Stockfish AI opponent with adjustable difficulty levels.
- Chess Rules Enforcement: Enforce standard chess rules: castling, en passant, promotion, check/checkmate, stalemate, threefold repetition, and 50-move rule.
- Move Validation and Highlighting: Highlight legal moves for the selected piece. Highlights the last move made, and the selected square.
- Timer Selection and Management: Offer a choice of timers (5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60 minutes and no timer). Clocks count down only for the side to move, and time-forfeit ends the game.
- Game State Indicators: Provide clear visual cues for game state: red circle around king on check, red square around king on checkmate. End-game popup displays “White wins”, “Black wins”, or “Draw”.
- Move List with PGN Export: Track and display a move list with options to export the game in Portable Game Notation (PGN) format.

## Style Guidelines:

- Primary color: Dark brown (#5C4033) to simulate the wood chess board.
- Background color: Very light brown (#F5F5DC) with low saturation (10%), similar to the "Beige" color used in old computers, to achieve the visual aesthetic from the user request.
- Accent color: Gold (#FFD700) to highlight interactive elements like move suggestions or selected pieces.
- Font pairing: 'Playfair' (serif) for headlines and 'PT Sans' (sans-serif) for body text. This choice mixes elegance and legibility for a sophisticated board game feel.
- Use clear and recognizable icons for actions like undo, redo, restart, and home.
- Responsive design adapting fluidly to different screen sizes, emulating chess.com layout but without copying assets. The board will be centered on the screen, with controls and move lists on the sides.
- Subtle animations for piece movements and UI transitions to enhance user engagement.