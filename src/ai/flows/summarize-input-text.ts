// Summarize the input text.
'use server';

/**
 * @fileOverview A text summarization AI agent.
 *
 * - summarizeInputText - A function that summarizes the input text.
 * - SummarizeInputTextOutput - The return type for the summarizeInputText function.
 * - SummarizeInputTextInput - The input type for the summarizeInputText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeInputTextSchema = z.object({
  text: z.string().describe('The text to summarize.'),
});
export type SummarizeInputTextInput = z.infer<typeof SummarizeInputTextSchema>;

const SummarizeInputTextOutputSchema = z.object({
  summary: z.string().describe('The summary of the text.'),
});
export type SummarizeInputTextOutput = z.infer<typeof SummarizeInputTextOutputSchema>;

export async function summarizeInputText(
  input: SummarizeInputTextInput
): Promise<SummarizeInputTextOutput> {
  return summarizeInputTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeInputTextPrompt',
  input: {schema: SummarizeInputTextSchema},
  output: {schema: SummarizeInputTextOutputSchema},
  prompt: `Summarize the following text:\n\n{{text}}`,
});

const summarizeInputTextFlow = ai.defineFlow(
  {
    name: 'summarizeInputTextFlow',
    inputSchema: SummarizeInputTextSchema,
    outputSchema: SummarizeInputTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
