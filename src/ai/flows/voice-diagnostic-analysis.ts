'use server';

/**
 * @fileOverview Implements the voice diagnostic and analysis flow.
 *
 * - analyzeVoice - Analyzes user's voice recording to provide insights into their prana, mind, and emotional patterns.
 * - VoiceDiagnosticInput - The input type for the analyzeVoice function.
 * - VoiceDiagnosticOutput - The return type for the analyzeVoice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceDiagnosticInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'The recorded voice audio data as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type VoiceDiagnosticInput = z.infer<typeof VoiceDiagnosticInputSchema>;

const VoiceDiagnosticOutputSchema = z.object({
  doshaImbalance: z.string().describe('The current dosha imbalance detected in the user.'),
  mindAnalysis: z.array(z.string()).describe('An analysis of the user\'s mind, including vritti patterns and emotional state.'),
  vedanticInsight: z.string().describe('A one-line Vedantic insight relevant to the user\'s current state.'),
  personalizedRitual: z.array(z.string()).describe('A list of steps for a personalized ritual to address the user\'s needs.'),
});
export type VoiceDiagnosticOutput = z.infer<typeof VoiceDiagnosticOutputSchema>;

export async function analyzeVoice(input: VoiceDiagnosticInput): Promise<VoiceDiagnosticOutput> {
  return voiceDiagnosticFlow(input);
}

const voiceDiagnosticPrompt = ai.definePrompt({
  name: 'voiceDiagnosticPrompt',
  input: {schema: VoiceDiagnosticInputSchema},
  output: {schema: VoiceDiagnosticOutputSchema},
  prompt: `You are an AI assistant that analyzes a user's voice recording to provide insights into their prana, mind, and emotional patterns based on Ayurvedic, Yogic, and Vedantic principles.

Analyze the following voice recording and provide the following information:

1.  Dosha Imbalance: Identify the user's current dosha imbalance (Vata, Pitta, Kapha).
2.  Mind Analysis: Analyze the user's mind, including any overactive vritti patterns, emotional fatigue signs, and suggested vritti replacements.
3.  Vedantic Insight: Offer a one-line Vedantic insight that is relevant to the user's current state.
4.  Personalized Ritual: Generate a list of steps for a personalized ritual that addresses the user's dosha imbalance, vritti patterns, and emotional state.  This should include breathing exercises, mantras, micro-meditations, and lifestyle suggestions.

Voice Recording: {{media url=audioDataUri}}

Please provide the output in JSON format.
`,
});

const voiceDiagnosticFlow = ai.defineFlow(
  {
    name: 'voiceDiagnosticFlow',
    inputSchema: VoiceDiagnosticInputSchema,
    outputSchema: VoiceDiagnosticOutputSchema,
  },
  async input => {
    const {output} = await voiceDiagnosticPrompt(input);
    return output!;
  }
);
