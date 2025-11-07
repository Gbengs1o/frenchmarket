'use server';

import { generateBlogPostDraft, GenerateBlogPostDraftInput } from '@/ai/flows/generate-blog-post-draft';
import { z } from 'zod';
import { experimental_streamText } from 'genkit/ai';

const schema = z.object({
  topic: z.string().min(1, { message: 'Topic is required.' }),
  language: z.enum(['French', 'English']),
});

type FormState = {
  message: string | null;
  draft: string;
  errors: {
    topic?: string[];
    language?: string[];
  } | null;
};

export async function generateDraftAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    topic: formData.get('topic'),
    language: formData.get('language'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid form data.',
      draft: '',
    };
  }
  
  try {
    const result = await generateBlogPostDraft(validatedFields.data as GenerateBlogPostDraftInput);
    if (result.draft) {
      return { message: 'Draft generated successfully.', draft: result.draft, errors: null };
    }
    return { message: 'AI failed to generate a draft.', draft: '', errors: null };
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred while generating the draft.', draft: '', errors: null };
  }
}
