'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating consolidated insights from multiple AI agents (Ayurveda, Yoga, Vedanta, and Mantra).
 *
 * - getMultiAgentInsights - A function that orchestrates the multi-agent insight generation process.
 * - MultiAgentInsightsInput - The input type for the getMultiAgentInsights function.
 * - MultiAgentInsightsOutput - The return type for the getMultiAgentInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MultiAgentInsightsInputSchema = z.object({
  dosha: z
    .object({
      vata: z.number().describe('Vata percentage.'),
      pitta: z.number().describe('Pitta percentage.'),
      kapha: z.number().describe('Kapha percentage.'),
    })
    .describe('The user\s dosha profile.'),
  guna: z
    .object({
      sattva: z.number().describe('Sattva percentage.'),
      rajas: z.number().describe('Rajas percentage.'),
      tamas: z.number().describe('Tamas percentage.'),
    })
    .describe('The user\s guna profile.'),
  sankalpa: z.string().describe('The user\s sankalpa (intention).'),
  voiceAnalysis: z.string().describe('The analysis of the user voice recording.'),
});
export type MultiAgentInsightsInput = z.infer<typeof MultiAgentInsightsInputSchema>;

const MultiAgentInsightsOutputSchema = z.object({
  ayurvedaInsight: z.string().describe('Insight from the Ayurveda agent.'),
  yogaInsight: z.string().describe('Insight from the Yoga agent.'),
  vedantaInsight: z.string().describe('Insight from the Vedanta agent.'),
mantraInsight: z.string().describe('Insight from the Mantra agent.'),
consensusInsight: z.string().describe('A consolidated insight from all agents.'),
});
export type MultiAgentInsightsOutput = z.infer<typeof MultiAgentInsightsOutputSchema>;

export async function getMultiAgentInsights(input: MultiAgentInsightsInput): Promise<MultiAgentInsightsOutput> {
  return multiAgentInsightsFlow(input);
}

const multiAgentInsightsPrompt = ai.definePrompt({
  name: 'multiAgentInsightsPrompt',
  input: {schema: MultiAgentInsightsInputSchema},
  output: {schema: MultiAgentInsightsOutputSchema},
  prompt: `You are a multi-agent system providing holistic insights based on Ayurveda, Yoga, Vedanta, and Mantra principles.

  Here's the user's profile:
  Dosha: Vata - {{dosha.vata}}%, Pitta - {{dosha.pitta}}%, Kapha - {{dosha.kapha}}%
  Guna: Sattva - {{guna.sattva}}%, Rajas - {{guna.rajas}}%, Tamas - {{guna.tamas}}%
  Sankalpa: {{sankalpa}}
  Voice Analysis: {{voiceAnalysis}}

  Provide insights from each agent:

  Ayurveda Insight:
  Yoga Insight:
  Vedanta Insight:
  Mantra Insight:

  Finally, provide a consolidated insight that synthesizes the perspectives of all agents:
  Consensus Insight:`,
});

const multiAgentInsightsFlow = ai.defineFlow(
  {
    name: 'multiAgentInsightsFlow',
    inputSchema: MultiAgentInsightsInputSchema,
    outputSchema: MultiAgentInsightsOutputSchema,
  },
  async input => {
    const {output} = await multiAgentInsightsPrompt(input);
    return output!;
  }
);
