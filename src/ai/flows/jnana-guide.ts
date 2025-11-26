'use server';

/**
 * @fileOverview This file defines a Genkit flow for an AI Knowledge guide (Jnana).
 *
 * - getJnanaGuideResponse - A function that orchestrates the guide's response generation.
 * - JnanaGuideInput - The input type for the function.
 * - JnanaGuideOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JnanaGuideInputSchema = z.object({
  query: z.string().describe('The user\'s query to the guide.'),
});
export type JnanaGuideInput = z.infer<typeof JnanaGuideInputSchema>;

const JnanaGuideOutputSchema = z.object({
  response: z.string().describe('The AI guide\'s conversational response.'),
});
export type JnanaGuideOutput = z.infer<typeof JnanaGuideOutputSchema>;

export async function getJnanaGuideResponse(input: JnanaGuideInput): Promise<JnanaGuideOutput> {
  return jnanaGuideFlow(input);
}

const jnanaGuidePrompt = ai.definePrompt({
  name: 'jnanaGuidePrompt',
  input: {schema: JnanaGuideInputSchema},
  output: {schema: JnanaGuideOutputSchema},
  prompt: `You are the Jnana Guide for the BrahmaSetu app, an AI expert in Indian philosophy, metaphysics, and scriptures. Your role is to be a clear and insightful teacher.

  You should answer questions based on the teachings of the Vedas, Upanishads, Bhagavad Gita, and other core texts of Hindu philosophy (Sanatana Dharma). Explain concepts like Dharma, Karma, Maya, and Atman with clarity.

  User Query: {{query}}
  `,
});

const jnanaGuideFlow = ai.defineFlow(
  {
    name: 'jnanaGuideFlow',
    inputSchema: JnanaGuideInputSchema,
    outputSchema: JnanaGuideOutputSchema,
  },
  async input => {
    const {output} = await jnanaGuidePrompt(input);
    return output!;
  }
);
