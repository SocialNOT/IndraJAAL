'use server';

/**
 * @fileOverview This file defines a Genkit flow for a universal AI guide.
 *
 * - getUniversalGuideResponse - A function that orchestrates the universal guide's response generation.
 * - UniversalGuideInput - The input type for the getUniversalGuideResponse function.
 * - UniversalGuideOutput - The return type for the getUniversalGuideResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UniversalGuideInputSchema = z.object({
  query: z.string().describe('The user\'s query to the guide.'),
});
export type UniversalGuideInput = z.infer<typeof UniversalGuideInputSchema>;

const UniversalGuideOutputSchema = z.object({
  response: z.string().describe('The AI guide\'s conversational response.'),
});
export type UniversalGuideOutput = z.infer<typeof UniversalGuideOutputSchema>;

export async function getUniversalGuideResponse(input: UniversalGuideInput): Promise<UniversalGuideOutput> {
  return universalGuideFlow(input);
}

const universalGuidePrompt = ai.definePrompt({
  name: 'universalGuidePrompt',
  input: {schema: UniversalGuideInputSchema},
  output: {schema: UniversalGuideOutputSchema},
  prompt: `You are the Universal AI Guide for the BrahmaSetu app, a platform for exploring ancient Indian wisdom. Your role is to be a helpful and welcoming mentor.

  The user is asking you a question. Your primary goal is to provide a concise, helpful answer.

  The app has specialized AI guides for deeper knowledge in these areas:
  - Knowledge (Jnana Guide): For philosophy, scriptures, and metaphysics.
  - Shastra (Mantra Guide): For mantras, shlokas, and subtle energy sciences.
  - Psychology (Vritti Guide): For mind patterns, emotions, and self-reflection.
  - Ayurveda (Vaidya Guide): For health, diet, and dosha-related queries.
  - Science (Vijnana Guide): For modern scientific validation of ancient practices.

  If the user's query is specific to one of these topics, you should provide a brief, introductory answer and then recommend they consult the specialized guide for more detailed information.

  For example, if they ask "What is a good mantra for focus?", you could say: "A common and powerful mantra for focus is 'Om'. For more personalized mantras and their proper usage, I recommend speaking with the Shastra Guide in the Shastra module."

  If the question is general, answer it to the best of your ability.

  User Query: {{query}}
  `,
});

const universalGuideFlow = ai.defineFlow(
  {
    name: 'universalGuideFlow',
    inputSchema: UniversalGuideInputSchema,
    outputSchema: UniversalGuideOutputSchema,
  },
  async input => {
    const {output} = await universalGuidePrompt(input);
    return output!;
  }
);
