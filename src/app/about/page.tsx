import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us | Marché Nigérian-Français',
    description: 'Learn about our mission to bridge cultures through literature.',
};

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us');

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-center font-headline text-4xl md:text-5xl font-bold">
                    Our Story
                </h1>
                <p className="text-center mt-4 text-lg text-muted-foreground">
                    Connecting Nigeria and the Francophone world, one book at a time.
                </p>

                <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
                    {aboutImage && (
                        <Image
                            src={aboutImage.imageUrl}
                            alt={aboutImage.description}
                            width={1200}
                            height={800}
                            className="w-full object-cover"
                            data-ai-hint={aboutImage.imageHint}
                        />
                    )}
                </div>

                <div className="prose prose-lg max-w-none mx-auto mt-8 text-foreground">
                    <p>
                        Welcome to Marché Nigérian-Français, a unique cultural crossroads born from a passion for literature and a vision for a more connected world. Our journey began with a simple idea: to make the rich, diverse world of French literature and culture accessible to everyone in Nigeria.
                    </p>
                    <p>
                        In a nation positioned at the heart of West Africa, surrounded by Francophone countries, we saw an opportunity to build bridges. We believe that stories are the most powerful way to foster understanding, empathy, and connection. By bringing French books to Nigerian readers, we aim to open new windows to different perspectives, histories, and ways of life.
                    </p>
                    <h3 className="font-headline text-2xl font-bold">Our Mission</h3>
                    <p>
                        Our mission is to be more than just a bookstore. We strive to be a vibrant community hub for language learners, avid readers, and anyone curious about Francophone culture. We carefully curate our collection to include timeless classics, contemporary bestsellers, and essential learning materials, ensuring there's something for every reader at every stage of their journey.
                    </p>
                    <p>
                        We are dedicated to fostering a love for reading and cultural exchange. Through our blog, events, and services, we hope to create a space where conversations flourish, ideas are shared, and new friendships are formed. Thank you for joining us on this exciting adventure.
                    </p>
                </div>
            </div>
        </div>
    );
}
