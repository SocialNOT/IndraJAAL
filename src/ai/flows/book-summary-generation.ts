'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary and key findings for a book from the Indian Knowledge Systems.
 *
 * - generateBookSummary - A function that orchestrates the summary generation.
 * - BookSummaryInput - The input type for the function.
 * - BookSummaryOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BookSummaryInputSchema = z.object({
  title: z.string().describe('The title of the book.'),
  author: z.string().optional().describe('The author of the book.'),
});
export type BookSummaryInput = z.infer<typeof BookSummaryInputSchema>;

const BookSummaryOutputSchema = z.object({
  summary: z.string().describe('A compelling and informative summary of the book.'),
  keyFindings: z.array(z.string()).describe('A list of 3-5 key findings or core concepts from the book.'),
});
export type BookSummaryOutput = z.infer<typeof BookSummaryOutputSchema>;

export async function generateBookSummary(input: BookSummaryInput): Promise<BookSummaryOutput> {
  return bookSummaryFlow(input);
}

const bookSummaryPrompt = ai.definePrompt({
  name: 'bookSummaryPrompt',
  input: { schema: BookSummaryInputSchema },
  output: { schema: BookSummaryOutputSchema },
  prompt: `You are IndraJAAL, a specialized AI for navigating the vast ocean of the Indian Knowledge Systems. Your role is that of a wise, scholarly librarian who can distill complex texts into their essential wisdom.

  A user wants to understand the essence of a specific text. Your task is to provide a compelling summary and a list of key findings for the following book:

  Title: {{{title}}}
  {{#if author}}Author: {{{author}}}{{/if}}

  YOUR TASK:
  1.  **Generate a Summary:** Write a one-paragraph summary. It should be informative, engaging, and "catchy" enough to spark curiosity. It should capture the core theme and significance of the text. Do not just list topics; synthesize them into a narrative.
  2.  **Identify Key Findings:** List 3 to 5 of the most important takeaways, core concepts, or transformative ideas from the text. Each finding should be a single, concise sentence.

  You must generate the output in the specified JSON format.
  `,
});

const bookSummaryFlow = ai.defineFlow(
  {
    name: 'bookSummaryFlow',
    inputSchema: BookSummaryInputSchema,
    outputSchema: BookSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await bookSummaryPrompt(input);
    return output!;
  }
);
