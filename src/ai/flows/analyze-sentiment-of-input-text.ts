'use server';
/**
 * @fileOverview A sentiment analysis AI agent.
 *
 * - analyzeSentimentOfInputText - A function that handles the sentiment analysis process.
 * - AnalyzeSentimentOfInputTextOutput - The return type for the analyzeSentimentOfInputText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSentimentOfInputTextOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'negative', 'neutral'])
    .describe('The sentiment of the text.'),
});

export type AnalyzeSentimentOfInputTextOutput =
  z.infer<typeof AnalyzeSentimentOfInputTextOutputSchema>;

export async function analyzeSentimentOfInputText(
  text: string
): Promise<AnalyzeSentimentOfInputTextOutput> {
  return analyzeSentimentOfInputTextFlow({text});
}

const prompt = ai.definePrompt({
  name: 'analyzeSentimentOfInputTextPrompt',
  input: {schema: z.object({text: z.string()})},
  output: {schema: AnalyzeSentimentOfInputTextOutputSchema},
  prompt: `Determine the sentiment of the following text. The sentiment can be positive, negative, or neutral. Return the sentiment.

Text: {{{text}}}`,
});

const analyzeSentimentOfInputTextFlow = ai.defineFlow(
  {
    name: 'analyzeSentimentOfInputTextFlow',
    inputSchema: z.object({text: z.string()}),
    outputSchema: AnalyzeSentimentOfInputTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
