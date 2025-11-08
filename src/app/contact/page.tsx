'use client';

import { useEffect, useActionState, useRef } from 'react';
import { Mail, MapPin, Phone, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { sendEmailAction, type FormState } from './actions';
import { Label } from '@/components/ui/label';

const initialState: FormState = {
    message: '',
    errors: null,
    isSuccess: false,
};

export default function ContactPage() {
    const [state, formAction, isPending] = useActionState(sendEmailAction, initialState);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.message) {
            toast({
                title: state.isSuccess ? 'Success!' : 'Error',
                description: state.message,
                variant: state.isSuccess ? 'default' : 'destructive',
            });
            if (state.isSuccess) {
                formRef.current?.reset();
            }
        }
    }, [state, toast]);

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Contact Us</h1>
                <p className="mt-2 text-lg text-muted-foreground">We'd love to hear from you.</p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Our Office</h3>
                            <p className="text-muted-foreground">123 Bookworm Lane, Lagos, Nigeria</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Email Us</h3>
                            <p className="text-muted-foreground">paulakpasi@gmail.com</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Call Us</h3>
                            <p className="text-muted-foreground">+234 703 277 6441</p>
                        </div>
                    </div>
                </div>

                <form ref={formRef} action={formAction} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Your Name</Label>
                        <Input id="name" name="name" placeholder="John Doe" />
                        {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor="email">Your Email</Label>
                        <Input id="email" name="email" type="email" placeholder="john.doe@example.com" />
                        {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" placeholder="Inquiry about an order" />
                        {state.errors?.subject && <p className="text-sm text-destructive">{state.errors.subject[0]}</p>}
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor="message">Your Message</Label>
                        <Textarea id="message" name="message" placeholder="Your message here..." rows={6} />
                         {state.errors?.message && <p className="text-sm text-destructive">{state.errors.message[0]}</p>}
                    </div>
                    <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isPending ? 'Sending...' : 'Send Message'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
