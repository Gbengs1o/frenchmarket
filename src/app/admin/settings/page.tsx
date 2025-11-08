
'use client';

import { useState, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getRecipientEmail, updateRecipientEmail } from '@/lib/data';
import { Loader2 } from 'lucide-react';
import { z } from 'zod';


const emailSchema = z.string().email({ message: 'Invalid email address.' });

type FormState = {
  message: string;
  error: string | null;
  isSuccess: boolean;
};

const initialState: FormState = {
    message: '',
    error: null,
    isSuccess: false,
};

async function updateEmailAction(prevState: FormState, formData: FormData): Promise<FormState> {
    const email = formData.get('email') as string;
    const validation = emailSchema.safeParse(email);

    if (!validation.success) {
        return {
            ...initialState,
            error: validation.error.flatten().fieldErrors.email?.[0] || 'Invalid email format.',
        }
    }

    try {
        await updateRecipientEmail(validation.data);
        return {
            error: null,
            isSuccess: true,
            message: 'Recipient email updated successfully!'
        }
    } catch (error: any) {
        console.error("Failed to update email:", error);
        return {
            ...initialState,
            message: error.message || 'An unknown error occurred.',
        }
    }
}


export default function SettingsPage() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();
    const [state, formAction, isPending] = useActionState(updateEmailAction, initialState);

    useEffect(() => {
        const fetchEmail = async () => {
            setIsLoading(true);
            try {
                const currentEmail = await getRecipientEmail();
                if (currentEmail) {
                    setEmail(currentEmail);
                }
            } catch (error) {
                console.error("Failed to fetch current email:", error);
                toast({
                    title: 'Error',
                    description: 'Could not load current settings.',
                    variant: 'destructive',
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchEmail();
    }, [toast]);
    
    useEffect(() => {
        if(state.message) {
            toast({
                title: state.isSuccess ? 'Success' : 'Error',
                description: state.message,
                variant: state.isSuccess ? 'default' : 'destructive',
            });
            if(state.isSuccess) {
                 setEmail(formData.get('email') as string);
            }
        }
    }, [state, toast])


    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
            <p className="text-muted-foreground">Manage your application's settings.</p>

            <form action={formAction}>
                <Card className="mt-8 max-w-2xl">
                    <CardHeader>
                        <CardTitle>Contact Form</CardTitle>
                        <CardDescription>
                            Set the email address where messages from the public contact form are sent.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="flex items-center space-x-2">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span>Loading current email...</span>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="email">Recipient Email</Label>
                                <Input 
                                    id="email" 
                                    name="email" 
                                    type="email" 
                                    defaultValue={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="recipient@example.com" 
                                />
                                 {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button type="submit" disabled={isPending || isLoading}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Settings
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
