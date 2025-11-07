import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');

    return (
        <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
            {heroImage && (
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint={heroImage.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 p-4">
                <h1 className="font-headline text-4xl md:text-6xl font-bold">
                    Le Marché de la Littérature Francophone
                </h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                    Your bridge to French culture in the heart of Nigeria. Discover books, connect with a community, and explore a new world.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/shop">Start Exploring</Link>
                </Button>
            </div>
        </section>
    );
}