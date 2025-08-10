'use server';

/**
 * @fileOverview Generates AI-powered previews of social media content.
 *
 * - generateContentPreview - A function that generates content previews.
 * - GenerateContentPreviewInput - The input type for the generateContentPreview function.
 * - GenerateContentPreviewOutput - The return type for the generateContentPreview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentPreviewInputSchema = z.object({
  brandVoice: z
    .string()
    .describe('A description of the brand voice and tone.'),
  marketingFramework: z
    .string()
    .describe('The marketing framework and themes for the content.'),
});
export type GenerateContentPreviewInput = z.infer<
  typeof GenerateContentPreviewInputSchema
>;

const GenerateContentPreviewOutputSchema = z.object({
  contentPreviews: z
    .array(z.string())
    .describe('An array of AI-generated social media content previews.'),
});
export type GenerateContentPreviewOutput = z.infer<
  typeof GenerateContentPreviewOutputSchema
>;

export async function generateContentPreview(
  input: GenerateContentPreviewInput
): Promise<GenerateContentPreviewOutput> {
  return generateContentPreviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContentPreviewPrompt',
  input: {schema: GenerateContentPreviewInputSchema},
  output: {schema: GenerateContentPreviewOutputSchema},
  prompt: `You are a social media content generation expert. Generate 3 social media content previews based on the brand voice and marketing framework provided.

Brand Voice: {{{brandVoice}}}
Marketing Framework: {{{marketingFramework}}}

Content Previews:
`,
});

const generateContentPreviewFlow = ai.defineFlow(
  {
    name: 'generateContentPreviewFlow',
    inputSchema: GenerateContentPreviewInputSchema,
    outputSchema: GenerateContentPreviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
