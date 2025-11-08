
'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { getRecipientEmails } from '@/lib/data';

const schema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  subject: z.string().min(1, { message: 'Subject is required.' }),
  message: z.string().min(1, { message: 'Message is required.' }),
});

export type FormState = {
  message: string;
  errors: Record<string, string[]> | null;
  isSuccess: boolean;
};

export async function sendEmailAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid form data. Please check your inputs.',
      isSuccess: false,
    };
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('Resend API key is not set.');
    return {
      message: 'Server configuration error. Please contact the administrator.',
      errors: null,
      isSuccess: false,
    }
  }

  const recipientEmails = await getRecipientEmails();
  if (!recipientEmails || recipientEmails.length === 0) {
    console.error('Recipient email is not configured.');
    return {
        message: 'Server configuration error: Recipient email is not set.',
        errors: null,
        isSuccess: false,
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from: 'FrenchMarket Contact <contact@innovastsolution.com>',
      to: recipientEmails,
      subject: `New Message from ${validatedFields.data.name}: ${validatedFields.data.subject}`,
      reply_to: validatedFields.data.email,
      html: `<p>You have a new message from the FrenchMarket contact form.</p>
             <p><strong>Name:</strong> ${validatedFields.data.name}</p>
             <p><strong>Email:</strong> ${validatedFields.data.email}</p>
             <p><strong>Message:</strong></p>
             <p>${validatedFields.data.message}</p>`,
    });

    if (error) {
      console.error('Resend error:', error);
      return {
        message: 'Failed to send message. Please try again later.',
        errors: null,
        isSuccess: false,
      };
    }

    return {
      message: 'Your message has been sent successfully!',
      errors: null,
      isSuccess: true,
    };
  } catch (error) {
    console.error('Email sending error:', error);
    return {
      message: 'An unexpected error occurred. Please try again.',
      errors: null,
      isSuccess: false,
    };
  }
}
