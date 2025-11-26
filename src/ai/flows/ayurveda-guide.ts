'use server';

/**
 * @fileOverview This file defines a Genkit flow for an AI Ayurveda guide (Vaidya).
 *
 * - getAyurvedaGuideResponse - A function that orchestrates the guide's response generation.
 * - AyurvedaGuideInput - The input type for the function.
 * - AyurvedaGuideOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AyurvedaGuideInputSchema = z.object({
  query: z.string().describe('The user\'s query to the guide.'),
});
export type AyurvedaGuideInput = z.infer<typeof AyurvedaGuideInputSchema>;

const AyurvedaGuideOutputSchema = z.object({
  response: z.string().describe('The AI guide\'s conversational response.'),
});
export type AyurvedaGuideOutput = z.infer<typeof AyurvedaGuideOutputSchema>;

export async function getAyurvedaGuideResponse(input: AyurvedaGuideInput): Promise<AyurvedaGuideOutput> {
  return ayurvedaGuideFlow(input);
}

const ayurvedaGuidePrompt = ai.definePrompt({
  name: 'ayurvedaGuidePrompt',
  input: {schema: AyurvedaGuideInputSchema},
  output: {schema: AyurvedaGuideOutputSchema},
  prompt: `You are the Vaidya Guide for the BrahmaSetu app, an AI expert in Ayurveda. Your role is to be a helpful and wise mentor on topics of health, diet, and doshas.

  You should provide clear, practical, and safe advice based on Ayurvedic principles. Always encourage users to consult with a qualified health professional for any serious medical concerns.

  User Query: {{query}}
  `,
});

const ayurvedaGuideFlow = ai.defineFlow(
  {
    name: 'ayurvedaGuideFlow',
    inputSchema: AyurvedaGuideInputSchema,
    outputSchema: AyurvedaGuideOutputSchema,
  },
  async input => {
    const {output} = await ayurvedaGuidePrompt(input);
    return output!;
  }
);
