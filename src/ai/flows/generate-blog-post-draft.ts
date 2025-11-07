'use server';

/**
 * @fileOverview An AI agent that generates initial drafts for blog posts.
 *
 * - generateBlogPostDraft - A function that handles the blog post draft generation process.
 * - GenerateBlogPostDraftInput - The input type for the generateBlogPostDraft function.
 * - GenerateBlogPostDraftOutput - The return type for the generateBlogPostDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogPostDraftInputSchema = z.object({
  topic: z.string().describe('The topic or keywords for the blog post.'),
  language: z.enum(['French', 'English']).describe('The desired language for the blog post.'),
});
export type GenerateBlogPostDraftInput = z.infer<typeof GenerateBlogPostDraftInputSchema>;

const GenerateBlogPostDraftOutputSchema = z.object({
  draft: z.string().describe('The generated draft for the blog post.'),
});
export type GenerateBlogPostDraftOutput = z.infer<typeof GenerateBlogPostDraftOutputSchema>;

export async function generateBlogPostDraft(input: GenerateBlogPostDraftInput): Promise<GenerateBlogPostDraftOutput> {
  return generateBlogPostDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogPostDraftPrompt',
  input: {schema: GenerateBlogPostDraftInputSchema},
  output: {schema: GenerateBlogPostDraftOutputSchema},
  prompt: `You are an AI assistant that helps blog administrators generate initial drafts for blog posts.

  Based on the provided topic and desired language, generate a draft for a blog post.

  Topic: {{{topic}}}
  Language: {{{language}}}

  Draft:
  `,
});

const generateBlogPostDraftFlow = ai.defineFlow(
  {
    name: 'generateBlogPostDraftFlow',
    inputSchema: GenerateBlogPostDraftInputSchema,
    outputSchema: GenerateBlogPostDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
