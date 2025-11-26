'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized rituals based on user data.
 *
 * The flow takes into account dosha imbalance, vritti patterns, sankalpa, sleep, and stress indicators to create a tailored ritual.
 *
 * @interface PersonalizedRitualInput - The input type for the personalizedRitual function.
 * @interface PersonalizedRitualOutput - The output type for the personalizedRitual function.
 * @function personalizedRitual - The main function to generate personalized rituals.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRitualInputSchema = z.object({
  doshaImbalance: z
    .string()
    .describe('The user\u2019s dosha imbalance (e.g., Vata ↑).'),
  vrittiPatterns: z
    .string()
    .describe('The user\u2019s vritti patterns (e.g., Overactive vritti patterns).'),
  sankalpa: z.string().describe('The user\u2019s sankalpa (e.g., Clarity & stability).'),
  sleepQuality: z
    .string()
    .describe('The user\u2019s sleep quality (e.g., Poor, Restless).'),
  stressLevel: z.string().describe('The user\u2019s stress level (e.g., High, Moderate).'),
});

export type PersonalizedRitualInput = z.infer<typeof PersonalizedRitualInputSchema>;

const PersonalizedRitualOutputSchema = z.object({
  ritualSteps: z.array(z.string()).describe('A list of steps for the personalized ritual.'),
});

export type PersonalizedRitualOutput = z.infer<typeof PersonalizedRitualOutputSchema>;

export async function personalizedRitual(
  input: PersonalizedRitualInput
): Promise<PersonalizedRitualOutput> {
  return personalizedRitualFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRitualPrompt',
  input: {schema: PersonalizedRitualInputSchema},
  output: {schema: PersonalizedRitualOutputSchema},
  prompt: `You are a ritual generator, creating personalized rituals based on user data.

  Consider the following information about the user to generate a ritual:

  Dosha Imbalance: {{{doshaImbalance}}}
  Vritti Patterns: {{{vrittiPatterns}}}
  Sankalpa: {{{sankalpa}}}
  Sleep Quality: {{{sleepQuality}}}
  Stress Level: {{{stressLevel}}}

  Create a step-by-step ritual that addresses the user's specific needs, providing clear and concise instructions for each step.

  Example Ritual Steps:
  [
    "Breathing exercise: 5 minutes of alternate nostril breathing (Nadi Shodhana)",
    "Mantra meditation: 10 minutes of So Hum mantra meditation",
    "Micro-meditation: 2 minutes of mindfulness meditation",
    "Lifestyle suggestion: Drink a cup of warm herbal tea (e.g., chamomile) before bed"
  ]
  `,
});

const personalizedRitualFlow = ai.defineFlow(
  {
    name: 'personalizedRitualFlow',
    inputSchema: PersonalizedRitualInputSchema,
    outputSchema: PersonalizedRitualOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
