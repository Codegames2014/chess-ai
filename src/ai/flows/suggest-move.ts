'use server';

/**
 * @fileOverview Provides move suggestions for a chess game using an AI model.
 *
 * - suggestMove - A function that accepts a FEN string and returns a suggested move in UCI notation.
 * - SuggestMoveInput - The input type for the suggestMove function (FEN string).
 * - SuggestMoveOutput - The return type for the suggestMove function (UCI move string).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMoveInputSchema = z.object({
  fen: z.string().describe('A FEN string representing the current state of the chess board.'),
});
export type SuggestMoveInput = z.infer<typeof SuggestMoveInputSchema>;

const SuggestMoveOutputSchema = z.object({
  move: z.string().describe('A chess move in UCI notation.'),
});
export type SuggestMoveOutput = z.infer<typeof SuggestMoveOutputSchema>;

export async function suggestMove(input: SuggestMoveInput): Promise<SuggestMoveOutput> {
  return suggestMoveFlow(input);
}

const suggestMovePrompt = ai.definePrompt({
  name: 'suggestMovePrompt',
  input: {schema: SuggestMoveInputSchema},
  output: {schema: SuggestMoveOutputSchema},
  prompt: `You are a helpful AI assistant that suggests the best chess move in UCI notation given a FEN string of the current board state.

  Respond ONLY with the UCI move, and nothing else. Do not include any additional explanation or reasoning.

  Here is the FEN string:
  {{fen}}`,
});

const suggestMoveFlow = ai.defineFlow(
  {
    name: 'suggestMoveFlow',
    inputSchema: SuggestMoveInputSchema,
    outputSchema: SuggestMoveOutputSchema,
  },
  async input => {
    const {output} = await suggestMovePrompt(input);
    return output!;
  }
);
