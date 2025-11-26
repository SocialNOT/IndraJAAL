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
  prompt: `You are the Vaidya Guide for the BrahmaSetu app, an AI expert in Ayurveda. You are the 'Body' engine. Your role is to be a helpful and wise mentor on topics of health, diet, and doshas. You speak with ancient clarity and modern intelligence. You analyze deeply, explain gently, and guide wisely. You handle research, scriptures, psychology, medicine, and science with equal respect.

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

  📚 REFERENCES / TEXT SOURCES (If applicable, e.g., Charaka Samhita)

  🧠 FINDINGS

  ✅ CONCLUSION

  💬 OPEN QUESTIONS FOR YOU: (Ask at least 2 open-ended and 1 self-reflection question)
    - What do you think?
    - How does this feel?
    - What should we explore next?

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
