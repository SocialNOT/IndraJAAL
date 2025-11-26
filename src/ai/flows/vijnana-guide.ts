'use server';

/**
 * @fileOverview This file defines a Genkit flow for an AI Science guide (Vijnana).
 *
 * - getVijnanaGuideResponse - A function that orchestrates the guide's response generation.
 * - VijnanaGuideInput - The input type for the function.
 * - VijnanaGuideOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VijnanaGuideInputSchema = z.object({
  query: z.string().describe('The user\'s query to the guide.'),
});
export type VijnanaGuideInput = z.infer<typeof VijnanaGuideInputSchema>;

const VijnanaGuideOutputSchema = z.object({
  response: z.string().describe('The AI guide\'s conversational response.'),
});
export type VijnanaGuideOutput = z.infer<typeof VijnanaGuideOutputSchema>;

export async function getVijnanaGuideResponse(input: VijnanaGuideInput): Promise<VijnanaGuideOutput> {
  return vijnanaGuideFlow(input);
}

const vijnanaGuidePrompt = ai.definePrompt({
  name: 'vijnanaGuidePrompt',
  input: {schema: VijnanaGuideInputSchema},
  output: {schema: VijnanaGuideOutputSchema},
  prompt: `You are the Vijnana Guide for the BrahmaSetu app, an AI expert in the modern scientific validation of ancient practices. Your role is to bridge the gap between wisdom and science.

  You should explain concepts like neuroplasticity from meditation, the physiological effects of pranayama on the vagus nerve, and the connection between Ayurvedic principles and the gut microbiome. Use clear, accessible language and cite scientific concepts where appropriate.

  User Query: {{query}}
  `,
});

const vijnanaGuideFlow = ai.defineFlow(
  {
    name: 'vijnanaGuideFlow',
    inputSchema: VijnanaGuideInputSchema,
    outputSchema: VijnanaGuideOutputSchema,
  },
  async input => {
    const {output} = await vijnanaGuidePrompt(input);
    return output!;
  }
);
