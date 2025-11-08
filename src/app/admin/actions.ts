'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { Resend } from 'resend';
import { addMinutes, isAfter } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';
import { SignJWT, jwtVerify } from 'jose';
import { initializeFirebase } from '@/firebase';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';

import { getRecipientEmails } from '@/lib/data';

const codeSchema = z.string().length(6, "Verification code must be 6 digits.");
const sessionSchema = z.object({
  id: z.string().uuid(),
});

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'default-secret-for-admin-auth-must-be-long-and-secure');
const COOKIE_NAME = 'admin_session';

// --- STATE TYPES ---
type SendCodeState = {
  status: 'initial' | 'success' | 'error';
  message: string;
  sessionId?: string;
};

type VerifyCodeState = {
  status: 'initial' | 'success' | 'error';
  message: string;
};

// --- HELPER FUNCTIONS ---
function generateRandomCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// --- SERVER ACTIONS ---

export async function sendVerificationCode(prevState: SendCodeState, formData: FormData): Promise<SendCodeState> {
  const recipientEmails = await getRecipientEmails();
  if (!recipientEmails || recipientEmails.length === 0) {
    return { status: 'error', message: 'No admin email is configured. Please contact support.' };
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('Resend API key is not set.');
    return { status: 'error', message: 'Email service is not configured correctly.' };
  }

  const { firestore } = initializeFirebase();
  const code = generateRandomCode();
  const sessionId = uuidv4();
  const expiresAt = addMinutes(new Date(), 10); // Code expires in 10 minutes

  const sessionRef = doc(firestore, 'admin-sessions', sessionId);

  try {
    // Store code and expiry in Firestore
    await setDoc(sessionRef, {
      code,
      expiresAt: expiresAt.toISOString(),
    });

    // Send email via Resend
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'FrenchMarket Admin <auth@innovastsolution.com>',
      to: recipientEmails,
      subject: 'Your FrenchMarket Admin Verification Code',
      html: `<p>Your verification code is: <strong>${code}</strong></p><p>This code will expire in 10 minutes.</p>`,
    });

    return { status: 'success', message: 'A verification code has been sent to the admin email address.', sessionId };

  } catch (error) {
    console.error('Error sending verification code:', error);
    return { status: 'error', message: 'An unexpected error occurred while sending the code.' };
  }
}


export async function verifyCodeAndCreateSession(prevState: VerifyCodeState, formData: FormData): Promise<VerifyCodeState> {
  const code = formData.get('code') as string;
  const sessionId = formData.get('sessionId') as string;

  const codeValidation = codeSchema.safeParse(code);
  const sessionValidation = sessionSchema.safeParse({ id: sessionId });

  if (!codeValidation.success) {
    return { status: 'error', message: codeValidation.error.flatten().formErrors[0] };
  }
  if (!sessionValidation.success) {
    return { status: 'error', message: 'Invalid session. Please try again.' };
  }

  const { firestore } = initializeFirebase();
  const sessionRef = doc(firestore, 'admin-sessions', sessionId);

  try {
    const sessionDoc = await getDoc(sessionRef);

    if (!sessionDoc.exists()) {
      return { status: 'error', message: 'Invalid session or code expired. Please request a new code.' };
    }

    const { code: storedCode, expiresAt } = sessionDoc.data();

    if (isAfter(new Date(), new Date(expiresAt))) {
      // Code is expired, delete the session doc and inform the user.
      await deleteDoc(sessionRef);
      return { status: 'error', message: 'Verification code has expired. Please request a new one.' };
    }

    if (storedCode !== code) {
      return { status: 'error', message: 'Invalid verification code.' };
    }
    
    // All checks passed. The code is valid.
    // Now we can safely delete the session document.
    await deleteDoc(sessionRef);

    // Code is valid, create a session JWT
    const expirationTime = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now
    const sessionToken = await new SignJWT({})
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime(expirationTime)
      .setIssuedAt()
      .setSubject('admin-user') // Static subject for this use case
      .sign(JWT_SECRET);
    
    cookies().set(COOKIE_NAME, sessionToken, {
        expires: expirationTime,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/admin',
    });

  } catch (error) {
    console.error('Error verifying code:', error);
    return { status: 'error', message: 'An unexpected error occurred during verification.' };
  }

  // Redirect to admin dashboard on success
  redirect('/admin');
}

export async function logout() {
    cookies().set(COOKIE_NAME, '', { expires: new Date(0), path: '/admin' });
    redirect('/admin/login');
}

export async function verifySession() {
    const cookie = cookies().get(COOKIE_NAME);
    if (!cookie) return null;

    try {
        const { payload } = await jwtVerify(cookie.value, JWT_SECRET);
        return payload;
    } catch (error) {
        console.warn('Session verification failed:', error);
        return null;
    }
}
