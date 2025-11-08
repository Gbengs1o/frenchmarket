
'use client';

import { useState, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getRecipientEmails, addRecipientEmail, removeRecipientEmail } from '@/lib/data';
import { Loader2, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { Badge } from '@/components/ui/badge';

const emailSchema = z.string().email({ message: 'Invalid email address.' });

type FormState = {
  message: string;
  error: string | null;
  isSuccess: boolean;
  newEmail?: string;
  deletedEmail?: string;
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
            isSuccess: false,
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
            isSuccess: false,
        }
    }
}

async function removeEmailAction(prevState: FormState, formData: FormData): Promise<FormState> {
    const email = formData.get('email') as string;
     if (!email) {
        return {
            ...initialState,
            error: 'Email to delete not provided.',
            isSuccess: false,
        };
    }

    try {
        await removeRecipientEmail(email);
        return {
            error: null,
            isSuccess: true,
            message: 'Recipient email removed successfully!',
            deletedEmail: email,
        };
    } catch (error: any) {
        console.error('Failed to remove email:', error);
        return {
            ...initialState,
            error: error.message || 'An unknown error occurred.',
            isSuccess: false,
        };
    }
}


export default function SettingsPage() {
    const [emails, setEmails] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();
    const [addState, addFormAction, isAddPending] = useActionState(addEmailAction, initialState);
    const [removeState, removeFormAction, isRemovePending] = useActionState(removeEmailAction, initialState);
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
        if (addState.message) {
            toast({
                title: addState.isSuccess ? 'Success' : 'Error',
                description: addState.error || addState.message,
                variant: addState.isSuccess ? 'default' : 'destructive',
            });
            if (addState.isSuccess && addState.newEmail) {
                 setEmails(prev => [...prev, addState.newEmail!]);
                 setNewEmail(''); // Clear input field on success
            }
        }
    }, [addState, toast]);

     useEffect(() => {
        if (removeState.message) {
            toast({
                title: removeState.isSuccess ? 'Success' : 'Error',
                description: removeState.error || removeState.message,
                variant: removeState.isSuccess ? 'default' : 'destructive',
            });
            if (removeState.isSuccess && removeState.deletedEmail) {
                 setEmails(prev => prev.filter(e => e !== removeState.deletedEmail));
            }
        }
    }, [removeState, toast]);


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
                                            <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1 text-sm flex items-center gap-2">
                                                <span>{email}</span>
                                                <form action={removeFormAction}>
                                                    <input type="hidden" name="email" value={email} />
                                                    <Button 
                                                        type="submit" 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        className="h-6 w-6 rounded-full hover:bg-destructive/20"
                                                        disabled={isRemovePending}
                                                    >
                                                        <Trash2 className="h-4 w-4 text-destructive/80" />
                                                    </Button>
                                                </form>
                                            </Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No recipient emails configured. Using default.</p>
                                )}
                            </div>
                             <form action={addFormAction} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Add New Recipient</Label>
                                    <div className="flex gap-2">
                                        <Input 
                                            id="email" 
                                            name="email" 
                                            type="email" 
                                            value={newEmail}
                                            onChange={(e) => setNewEmail(e.target.value)}
                                            placeholder="new-recipient@example.com"
                                            className="flex-grow"
                                        />
                                        <Button type="submit" disabled={isAddPending || isLoading}>
                                            {isAddPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Add
                                        </Button>
                                    </div>
                                    {addState?.error && <p className="text-sm text-destructive">{addState.error}</p>}
                                </div>
                            </form>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
