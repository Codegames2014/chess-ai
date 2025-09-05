import type { Piece } from 'chess.js';
import * as React from 'react';

const SvgPiece: React.FC<React.SVGProps<SVGSVGElement>> = props => (
  <svg viewBox="0 0 45 45" {...props} />
);

const BlackBishop = () => (
  <SvgPiece>
    <g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2" />
      <path d="M15 32c-3-3-6-9-6-12 0-2 1-3.5 3-5 1.5-1 2.5-1.5 4-2.5s2.5-2 2.5-2.5c0-1.5-1.5-2.5-2.5-2.5-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5c1.5 0 2.5 1 2.5 2.5S25 10 25 11.5s1.5 1.5 2.5 2.5c1.5 0 2.5 1 2.5 2.5s-1 2.5-2.5 2.5c-1.5 0-2.5 1-2.5 2.5s.5 2 2.5 2.5S31.5 21 33 22.5c2 1.5 3 3 3 5 0 3-3 9-6 12" />
      <path d="M25 8.5c0-1.5-1.5-2.5-2.5-2.5C21 6 20 7 20 8.5" />
      <path d="M15 32c0 2 2 4 7.5 4s7.5-2 7.5-4" />
    </g>
  </SvgPiece>
);

const WhiteBishop = () => (
  <SvgPiece>
    <g fill="none" fillRule="evenodd" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2" />
      <path d="M15 32c-3-3-6-9-6-12 0-2 1-3.5 3-5 1.5-1 2.5-1.5 4-2.5s2.5-2 2.5-2.5c0-1.5-1.5-2.5-2.5-2.5-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5c1.5 0 2.5 1 2.5 2.5S25 10 25 11.5s1.5 1.5 2.5 2.5c1.5 0 2.5 1 2.5 2.5s-1 2.5-2.5 2.5c-1.5 0-2.5 1-2.5 2.5s.5 2 2.5 2.5S31.5 21 33 22.5c2 1.5 3 3 3 5 0 3-3 9-6 12" />
      <path d="M25 8.5c0-1.5-1.5-2.5-2.5-2.5C21 6 20 7 20 8.5" />
      <path d="M15 32c0 2 2 4 7.5 4s7.5-2 7.5-4" fill="#FFF" />
    </g>
  </SvgPiece>
);

const BlackKing = () => (
  <SvgPiece>
    <g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.5 11.63V6M20 8h5" />
      <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#000" />
      <path d="M12.5 37c5.5-1.5 14.5-1.5 20 0m-20-4c5.5-1.5 14.5-1.5 20 0m-18 4s-1-2.5-1-4c0-4 6.5-13.5 11-13.5s11 9.5 11 13.5c0 1.5-1 4-1 4" />
      <path d="M12.5 37c0 2.5 2.5 4.5 10 4.5s10-2 10-4.5" />
    </g>
  </SvgPiece>
);

const WhiteKing = () => (
  <SvgPiece>
    <g fill="#FFF" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.5 11.63V6M20 8h5" stroke="#000" />
      <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#FFF" stroke="#000" />
      <path d="M12.5 37c5.5-1.5 14.5-1.5 20 0m-20-4c5.5-1.5 14.5-1.5 20 0m-18 4s-1-2.5-1-4c0-4 6.5-13.5 11-13.5s11 9.5 11 13.5c0 1.5-1 4-1 4" fill="#FFF" stroke="#000" />
      <path d="M12.5 37c0 2.5 2.5 4.5 10 4.5s10-2 10-4.5" stroke="#000" />
    </g>
  </SvgPiece>
);

const BlackKnight = () => (
  <SvgPiece>
    <g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10c1.5 0 1.5 2.5 1.5 2.5-1.5 1-2 2-2.5 4s-1.5 4-2.5 4-2-1-2.5-1-1.5-2.5-1.5-4 0-1.5.5-2 1-1.5 1-2c-.5-.5-1-1-1.5-1.5C14 9 13.5 8 13.5 6s1-3 2-3.5c1-.5 2.5 0 2.5 0s1.5 1.5 2 2.5c.5 1 .5 2 .5 2" />
      <path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zm15 0a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" />
      <path d="M12 29.5s1.5-1 3.5-1 3.5 1 3.5 1" />
      <path d="M11 38c3.5-1 6.5-1 10 0-1.5 2-4.5 4-10 4s-8.5-2-10-4c3.5-1 6.5-1 10 0z" fill="#000" />
      <path d="M12 30c0 4.5 3 8 10.5 8s10.5-3.5 10.5-8-3-12-3-12-8.5 7-18 7" />
    </g>
  </SvgPiece>
);

const WhiteKnight = () => (
  <SvgPiece>
    <g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10c1.5 0 1.5 2.5 1.5 2.5-1.5 1-2 2-2.5 4s-1.5 4-2.5 4-2-1-2.5-1-1.5-2.5-1.5-4 0-1.5.5-2 1-1.5 1-2c-.5-.5-1-1-1.5-1.5C14 9 13.5 8 13.5 6s1-3 2-3.5c1-.5 2.5 0 2.5 0s1.5 1.5 2 2.5c.5 1 .5 2 .5 2z" fill="#FFF" />
      <path d="M11.5 25.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zm15 0a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" />
      <path d="M12 29.5s1.5-1 3.5-1 3.5 1 3.5 1" />
      <path d="M11 38c3.5-1 6.5-1 10 0-1.5 2-4.5 4-10 4s-8.5-2-10-4c3.5-1 6.5-1 10 0z" fill="#FFF" />
      <path d="M12 30c0 4.5 3 8 10.5 8s10.5-3.5 10.5-8-3-12-3-12-8.5 7-18 7z" fill="#FFF" />
    </g>
  </SvgPiece>
);

const BlackPawn = () => (
  <SvgPiece>
    <g fill="#000" stroke="#000" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22.5 9.5c2.5 0 4.5 2 4.5 4.5 0 1.5-1.5 3.5-2.5 4.5h-4c-1-1-2.5-3-2.5-4.5 0-2.5 2-4.5 4.5-4.5z" />
      <path d="M12.5 36.5h20v-3h-20zM22.5 26.5l-3 10h6l-3-10z" />
    </g>
  </SvgPiece>
);

const WhitePawn = () => (
  <SvgPiece>
    <g fill="#FFF" stroke="#000" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22.5 9.5c2.5 0 4.5 2 4.5 4.5 0 1.5-1.5 3.5-2.5 4.5h-4c-1-1-2.5-3-2.5-4.5 0-2.5 2-4.5 4.5-4.5z" />
      <path d="M12.5 36.5h20v-3h-20zM22.5 26.5l-3 10h6l-3-10z" />
    </g>
  </SvgPiece>
);

const BlackQueen = () => (
  <SvgPiece>
    <g fill="#000" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm17 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm17 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-8.5-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-17 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
      <path d="M9 26c8.5-1.5 21-1.5 27 0l-2.5 11.5-22 0z" />
      <path d="M9 26c0-2.5-1.5-5-3-7.5-1-1.5-1-2.5-1-2.5-1.5-5 .5-8.5 6-8.5s6 3 6 8.5c0 0 .5 1-1 2.5-1.5 2.5-3 5-3 7.5" />
      <path d="M22.5 26c0-2.5-1.5-5-3-7.5-1-1.5-1-2.5-1-2.5-1.5-5 .5-8.5 6-8.5s6 3 6 8.5c0 0 .5 1-1 2.5-1.5 2.5-3 5-3 7.5" />
      <path d="M36 26c0-2.5-1.5-5-3-7.5-1-1.5-1-2.5-1-2.5-1.5-5 .5-8.5 6-8.5s6 3 6 8.5c0 0 .5 1-1 2.5-1.5 2.5-3 5-3 7.5" />
      <path d="M6.5 37.5c5.5-1.5 29.5-1.5 35 0-2.5 2.5-7 4.5-17.5 4.5S9 40 6.5 37.5z" />
    </g>
  </SvgPiece>
);

const WhiteQueen = () => (
  <SvgPiece>
    <g fill="#FFF" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm17 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm17 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-8.5-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-17 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
      <path d="M9 26c8.5-1.5 21-1.5 27 0l-2.5 11.5-22 0z" />
      <path d="M9 26c0-2.5-1.5-5-3-7.5-1-1.5-1-2.5-1-2.5-1.5-5 .5-8.5 6-8.5s6 3 6 8.5c0 0 .5 1-1 2.5-1.5 2.5-3 5-3 7.5" />
      <path d="M22.5 26c0-2.5-1.5-5-3-7.5-1-1.5-1-2.5-1-2.5-1.5-5 .5-8.5 6-8.5s6 3 6 8.5c0 0 .5 1-1 2.5-1.5 2.5-3 5-3 7.5" />
      <path d="M36 26c0-2.5-1.5-5-3-7.5-1-1.5-1-2.5-1-2.5-1.5-5 .5-8.5 6-8.5s6 3 6 8.5c0 0 .5 1-1 2.5-1.5 2.5-3 5-3 7.5" />
      <path d="M6.5 37.5c5.5-1.5 29.5-1.5 35 0-2.5 2.5-7 4.5-17.5 4.5S9 40 6.5 37.5z" />
    </g>
  </SvgPiece>
);

const BlackRook = () => (
  <SvgPiece>
    <g fill="#000" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 39h27v-3H9v3zM12.5 32l1.5-11.5h17l1.5 11.5h-20zM12 36h21" />
      <path d="M14 14.5v-5h17v5h-17zM14 9h17v3h-17z" />
      <path d="M14 14.5L11 9h23l-3 5.5h-17z" />
    </g>
  </SvgPiece>
);

const WhiteRook = () => (
  <SvgPiece>
    <g fill="#FFF" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 39h27v-3H9v3zM12.5 32l1.5-11.5h17l1.5 11.5h-20zM12 36h21" />
      <path d="M14 14.5v-5h17v5h-17zM14 9h17v3h-17z" />
      <path d="M14 14.5L11 9h23l-3 5.5h-17z" />
    </g>
  </SvgPiece>
);

const pieceMap: Record<string, React.FC> = {
  br: BlackRook,
  bn: BlackKnight,
  bb: BlackBishop,
  bq: BlackQueen,
  bk: BlackKing,
  bp: BlackPawn,
  wr: WhiteRook,
  wn: WhiteKnight,
  wb: WhiteBishop,
  wq: WhiteQueen,
  wk: WhiteKing,
  wp: WhitePawn,
};

export const PieceIcon: React.FC<{ piece: Piece | null }> = ({ piece }) => {
  if (!piece) return null;
  const PieceComponent = pieceMap[`${piece.color}${piece.type}`];
  return PieceComponent ? <PieceComponent /> : null;
};
