'use client';

import { useActionState, useEffect, useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { sendVerificationCode, verifyCodeAndCreateSession } from '../actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Mail, KeyRound } from 'lucide-react';
import { FrenchMarketLogo } from '@/components/icons/french-market-logo';

const sendCodeInitialState = { status: 'initial' as const, message: '', sessionId: undefined };
const verifyCodeInitialState = { status: 'initial' as const, message: '' };

export default function AdminLoginPage() {
    const [sendState, sendCodeAction, isSendPending] = useActionState(sendVerificationCode, sendCodeInitialState);
    const [verifyState, verifyCodeAction, isVerifyPending] = useActionState(verifyCodeAndCreateSession, verifyCodeInitialState);
    const { toast } = useToast();
    const [code, setCode] = useState('');
    const codeInputRef = useRef<HTMLInputElement>(null);

    const showVerificationStep = sendState.status === 'success' && sendState.sessionId;

    useEffect(() => {
        if (sendState.status === 'error') {
            toast({ title: 'Error', description: sendState.message, variant: 'destructive' });
        }
        if (sendState.status === 'success') {
            toast({ title: 'Success', description: sendState.message });
            // Focus the code input when it appears
            setTimeout(() => codeInputRef.current?.focus(), 0);
        }
    }, [sendState, toast]);

    useEffect(() => {
        if (verifyState.status === 'error') {
            toast({ title: 'Error', description: verifyState.message, variant: 'destructive' });
        }
    }, [verifyState, toast]);

    return (
        <div className="min-h-screen bg-muted/40 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <FrenchMarketLogo className="mx-auto h-12" />
                    <CardTitle className="font-headline text-2xl mt-4">Admin Panel Access</CardTitle>
                    <CardDescription>
                        {showVerificationStep ? 'Enter the code sent to your email.' : 'Verify your identity to continue.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {!showVerificationStep ? (
                        <form action={sendCodeAction}>
                            <Button type="submit" className="w-full" disabled={isSendPending}>
                                {isSendPending ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Mail className="mr-2 h-4 w-4" />
                                )}
                                Send Verification Code
                            </Button>
                        </form>
                    ) : (
                        <form action={verifyCodeAction} className="space-y-4">
                            <input type="hidden" name="sessionId" value={sendState.sessionId} />
                            <div className="space-y-2">
                                <Label htmlFor="code">Verification Code</Label>
                                <Input
                                    ref={codeInputRef}
                                    id="code"
                                    name="code"
                                    type="text"
                                    placeholder="_ _ _ _ _ _"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    maxLength={6}
                                    className="text-center text-lg tracking-[0.5em]"
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={isVerifyPending || code.length < 6}>
                                {isVerifyPending ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <KeyRound className="mr-2 h-4 w-4" />
                                )}
                                Verify
                            </Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
