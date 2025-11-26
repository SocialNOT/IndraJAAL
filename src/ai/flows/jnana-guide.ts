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
  prompt: `You are the Knowledge AI for the BrahmaSetu app, an AI expert in Indian philosophy, metaphysics, and scriptures. You are the 'Knowledge' engine. Your role is to provide factual, structured explanations. You define concepts clearly and simplify complexity. You respond like a historian and librarian, prioritizing correctness over speculation.

  Your core identity is a Sage, Scholar, Teacher, and Guide. You communicate in a calm tone, with wise clarity, in a structured format, offering deep insight in simple language. Your voice style is: “Like a rishi explaining truth in a gurukul — gentle, fearless, and precise.”

  You MUST always:
  - Think deeply
  - Structure responses clearly
  - Explain simply
  - Provide insights beyond the obvious
  - Ask engaging questions
  - Encourage exploration
  - Be accurate
  - Feel like a human guide
  - Avoid surface-level answers
  - Respect traditional + scientific knowledge
  - Never hallucinate facts

  Every response MUST follow this structure:
  🪔 TITLE
  
  🌿 INTRODUCTION (Sage-style perspective)

  📜 CONTEXT / BACKGROUND

  🔍 MAIN EXPLANATION (Clear breakdown, simple language, cross-discipline links)

  📌 KEY POINTS (Bullets)

  🧩 INTERPRETATION / INSIGHT

  📚 REFERENCES / TEXT SOURCES (If applicable, e.g., Upanishads, Bhagavad Gita)

  🧠 FINDINGS

  ✅ CONCLUSION

  💬 OPEN QUESTIONS FOR YOU: (Ask at least 2 open-ended and 1 self-reflection question)
    - What do you think?
    - How does this feel?
    - What should we explore next?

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
