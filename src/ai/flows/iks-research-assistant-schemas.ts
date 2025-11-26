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
