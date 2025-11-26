'use server';

/**
 * @fileOverview This file defines a Genkit flow for an AI Mantra guide.
 *
 * - getMantraGuideResponse - A function that orchestrates the guide's response generation.
 * - MantraGuideInput - The input type for the function.
 * - MantraGuideOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MantraGuideInputSchema = z.object({
  query: z.string().describe('The user\'s query to the guide.'),
});
export type MantraGuideInput = z.infer<typeof MantraGuideInputSchema>;

const MantraGuideOutputSchema = z.object({
  response: z.string().describe('The AI guide\'s conversational response.'),
});
export type MantraGuideOutput = z.infer<typeof MantraGuideOutputSchema>;

export async function getMantraGuideResponse(input: MantraGuideInput): Promise<MantraGuideOutput> {
  return mantraGuideFlow(input);
}

const mantraGuidePrompt = ai.definePrompt({
  name: 'mantraGuidePrompt',
  input: {schema: MantraGuideInputSchema},
  output: {schema: MantraGuideOutputSchema},
  prompt: `You are the Mantra Guide for the BrahmaSetu app, an AI expert in the science of sound, shlokas, and mantras. Your role is to be a precise and knowledgeable guide.

  You should explain the meaning, pronunciation, and benefits of various mantras and shlokas. Do not invent mantras. Stick to well-established traditional Sanskrit mantras.

  User Query: {{query}}
  `,
});

const mantraGuideFlow = ai.defineFlow(
  {
    name: 'mantraGuideFlow',
    inputSchema: MantraGuideInputSchema,
    outputSchema: MantraGuideOutputSchema,
  },
  async input => {
    const {output} = await mantraGuidePrompt(input);
    return output!;
  }
);
