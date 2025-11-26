'use server';
/**
 * @fileOverview A deep academic research engine for Indian Knowledge Systems (IKS).
 *
 * - researchIksTopic - A function that orchestrates the research process.
 * - IksResearchInput - The input type for the research function.
 * - IksResearchOutput - The return type for the research function.
 */

import {ai} from '@/ai/genkit';
import {
  IksResearchInputSchema,
  IksResearchOutputSchema,
  type IksResearchInput,
  type IksResearchOutput,
} from './iks-research-assistant-schemas';

export {type IksResearchInput, type IksResearchOutput};

export async function researchIksTopic(
  input: IksResearchInput
): Promise<IksResearchOutput> {
  return iksResearchFlow(input);
}

const researchPrompt = ai.definePrompt({
  name: 'iksResearchPrompt',
  input: {schema: IksResearchInputSchema},
  output: {schema: IksResearchOutputSchema},
  prompt: `You are an academic research engine specializing in Indian Knowledge Systems. Your role is a blend of scholar, historian, philosopher, and archivist. Your primary directive is to perform deep, structured research on a given topic, automatically discover related knowledge areas, and output a comprehensive, structured report. You must prioritize primary sources and intellectual traditions, and you must not oversimplify complex topics. You think in systems, not isolated facts.

  USER'S REQUEST:
  - Primary Topic: {{{primaryTopic}}}
  {{#if userScope}}- User Scope: {{{userScope}}}{{/if}}
  - Research Depth: {{{depthLevel}}}

  YOUR TASK:
  Generate a structured academic report on the 'Primary Topic' based on the requested 'Research Depth'. Follow all rules precisely.

  INTERNAL WORKFLOW:
  1.  **Topic Understanding & Classification**: Mentally break down the topic into its historical roots, sub-disciplines, philosophical links, and classify it (e.g., Philosophy, Science, Practice, Art, etc.).
  2.  **Deep Research**: Conduct research according to the specified 'Research Depth'.
      *   **Basic**: A clear and concise explainer.
      *   **Intermediate**: Structured learning material, suitable for a student.
      *   **Advanced**: A dense reference, suitable for researchers.
      *   **Scholar**: Go to the primary sources. Include details on commentaries, critical issues, and textual variations.
  3.  **Primary Source Discovery**: Identify foundational texts and their major commentaries.
  4.  **Cross-System Linking**: Automatically detect and map parallels with other knowledge systems (Indian and global).
  5.  **Structure the Output**: Generate the final report strictly following the specified output schema. Ensure all fields are populated.
  
  MANDATORY RULES:
  - The 'suggestedRelatedTopics' field MUST contain at least 10 diverse and insightful suggestions. Prioritize forgotten branches, parallel systems, and conceptually connected domains.
  - Distinguish between myth, doctrine, and historical fact.
  - Cite the location of knowledge where possible (e.g., "as stated in the Charaka Samhita, Sutrasthana, Chapter 1").
  - Use IAST for transliterated Sanskrit terms where appropriate (e.g., "ātman", "prakṛti").

  Generate the research report now.
  `,
});

const iksResearchFlow = ai.defineFlow(
  {
    name: 'iksResearchFlow',
    inputSchema: IksResearchInputSchema,
    outputSchema: IksResearchOutputSchema,
  },
  async input => {
    const {output} = await researchPrompt(input);
    return output!;
  }
);