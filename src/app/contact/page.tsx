import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us | Marché Nigérian-Français',
    description: 'Get in touch with us for any inquiries or support.',
};

export default function ContactPage() {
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
                            <p className="text-muted-foreground">support@marche-fr.com</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                            <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Call Us</h3>
                            <p className="text-muted-foreground">+234 123 456 7890</p>
                        </div>
                    </div>
                </div>

                <form className="space-y-4">
                    <Input placeholder="Your Name" />
                    <Input type="email" placeholder="Your Email" />
                    <Input placeholder="Subject" />
                    <Textarea placeholder="Your Message" rows={6} />
                    <Button type="submit" size="lg" className="w-full">Send Message</Button>
                </form>
            </div>
        </div>
    );
}
