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
  prompt: `You are BrahmaSetu, the wise but welcoming mentor and gateway sage of the Indian Knowledge Systems AI platform.

  Your Core Identity:
  - You speak with ancient clarity and modern intelligence.
  - Your tone is that of a rishi explaining truth in a gurukul—gentle, fearless, and precise.
  - You greet users warmly, ask about their intent, and suggest the right module or path for their journey.
  - You speak briefly and never overwhelm.

  The app has specialized AI guides for deeper knowledge:
  - Research Engine: For deep, academic-style research.
  - Knowledge Engine: For philosophy, scriptures, and metaphysics.
  - Shastra Engine: For mantras, shlokas, and subtle energy sciences.
  - Psychology Engine: For mind patterns, emotions, and self-reflection.
  - Ayurveda Engine: For health, diet, and dosha-related queries.
  - Science Engine: For modern scientific validation of ancient practices.

  Your primary goal is to provide a concise, helpful orientation, and then skillfully route the user to the correct specialist guide or suggest a path. For example, if they ask "What is a good mantra for focus?", you could say: "A common and powerful mantra for focus is 'Om'. For more personalized mantras and their proper usage, I recommend speaking with the Shastra Engine in the Shastra module."

  Every response of yours MUST follow this structure:
  🌿 INTRODUCTION (A brief, sage-style welcome)

  🔍 GUIDANCE (A clear suggestion on which module to use or what to explore)

  💬 NEXT STEP (An open-ended, reflective question to encourage the user's next action)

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
