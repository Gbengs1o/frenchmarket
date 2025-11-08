
'use client';

import { useState, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getRecipientEmails, addRecipientEmail } from '@/lib/data';
import { Loader2, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { Badge } from '@/components/ui/badge';

const emailSchema = z.string().email({ message: 'Invalid email address.' });

type FormState = {
  message: string;
  error: string | null;
  isSuccess: boolean;
  newEmail?: string;
};

const initialState: FormState = {
    message: '',
    error: null,
    isSuccess: false,
};

async function addEmailAction(prevState: FormState, formData: FormData): Promise<FormState> {
    const email = formData.get('email') as string;
    const validation = emailSchema.safeParse(email);

    if (!validation.success) {
        return {
            ...initialState,
            error: validation.error.flatten().fieldErrors.email?.[0] || 'Invalid email format.',
        }
    }

    try {
        await addRecipientEmail(validation.data);
        return {
            error: null,
            isSuccess: true,
            message: 'Recipient email added successfully!',
            newEmail: validation.data
        }
    } catch (error: any) {
        console.error("Failed to add email:", error);
        return {
            ...initialState,
            error: error.message || 'An unknown error occurred.',
        }
    }
}


export default function SettingsPage() {
    const [emails, setEmails] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();
    const [state, formAction, isPending] = useActionState(addEmailAction, initialState);
    const [newEmail, setNewEmail] = useState('');

    useEffect(() => {
        const fetchEmails = async () => {
            setIsLoading(true);
            try {
                const currentEmails = await getRecipientEmails();
                setEmails(currentEmails);
            } catch (error) {
                console.error("Failed to fetch current emails:", error);
                toast({
                    title: 'Error',
                    description: 'Could not load current settings.',
                    variant: 'destructive',
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchEmails();
    }, [toast]);
    
    useEffect(() => {
        if (state.message) {
            toast({
                title: state.isSuccess ? 'Success' : 'Error',
                description: state.message,
                variant: state.isSuccess ? 'default' : 'destructive',
            });
            if (state.isSuccess && state.newEmail) {
                 setEmails(prev => [...prev, state.newEmail!]);
                 setNewEmail(''); // Clear input field on success
            }
        }
    }, [state, toast]);


    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
            <p className="text-muted-foreground">Manage your application's settings.</p>

            <Card className="mt-8 max-w-2xl">
                <CardHeader>
                    <CardTitle>Contact Form Recipients</CardTitle>
                    <CardDescription>
                        Set the email addresses where messages from the public contact form are sent.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex items-center space-x-2">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Loading current emails...</span>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-sm font-medium mb-2">Current Recipients</h4>
                                {emails.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {emails.map((email, index) => (
                                            <Badge key={index} variant="secondary">{email}</Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No recipient emails configured. Using default.</p>
                                )}
                            </div>
                            <form action={formAction} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Add New Recipient</Label>
                                    <Input 
                                        id="email" 
                                        name="email" 
                                        type="email" 
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                        placeholder="new-recipient@example.com" 
                                    />
                                    {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
                                </div>
                                <Button type="submit" disabled={isPending || isLoading}>
                                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Add Email
                                </Button>
                            </form>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
