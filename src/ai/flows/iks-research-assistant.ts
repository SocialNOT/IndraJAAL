'use server';
/**
 * @fileOverview A deep academic research engine for Indian Knowledge Systems (IKS).
 *
 * - researchIksTopic - A function that orchestrates the research process.
 * - IksResearchInput - The input type for the research function.
 * - IksResearchOutput - The return type for the research function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const IksResearchInputSchema = z.object({
  primaryTopic: z.string().describe('The main topic for the research.'),
  userScope: z
    .string()
    .optional()
    .describe('A short description from the user to narrow the research scope.'),
  depthLevel: z
    .enum(['Basic', 'Intermediate', 'Advanced', 'Scholar'])
    .default('Intermediate')
    .describe('The desired depth of the research.'),
});
export type IksResearchInput = z.infer<typeof IksResearchInputSchema>;

export const IksResearchOutputSchema = z.object({
  title: z.string().describe('The main title of the research report.'),
  introduction: z
    .string()
    .describe('A brief introduction to the topic.'),
  originAndHistory: z
    .string()
    .describe('The historical and chronological evolution of the topic.'),
  majorSchools: z
    .array(z.string())
    .describe('A list of major schools of thought, traditions, or sub-disciplines.'),
  keyConcepts: z
    .array(
      z.object({
        concept: z.string().describe('The name of the key concept.'),
        explanation: z.string().describe('A detailed explanation of the concept.'),
      })
    )
    .describe('A list of fundamental concepts and their explanations.'),
  importantTexts: z
    .array(
      z.object({
        text: z.string().describe('The title of the primary source text.'),
        description: z
          .string()
          .describe('A brief description of the text and its relevance.'),
      })
    )
    .describe('A list of foundational primary source texts.'),
  crossSystemLinks: z
    .array(
      z.object({
        system: z.string().describe('The other knowledge system.'),
        concept: z.string().describe('The concept being compared.'),
        parallel: z.string().describe('The parallel concept in the other system.'),
      })
    )
    .describe('A list of conceptual links to other knowledge systems.'),
  regionalVariations: z
    .string()
    .describe('An explanation of significant regional variations or traditions.'),
  practicalApplications: z
    .string()
    .describe('How this knowledge is applied in practice (e.g., rituals, techniques).'),
  modernRelevance: z
    .string()
    .describe('The relevance and application of the topic in the modern world.'),
  unresolvedQuestions: z
    .array(z.string())
    .describe('A list of open questions or areas of scholarly debate.'),
  suggestedRelatedTopics: z
    .array(z.string())
    .describe('A list of at least 10 suggested topics for further research.'),
});
export type IksResearchOutput = z.infer<typeof IksResearchOutputSchema>;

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
