import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');
    return (
        <section className="relative h-[60vh] md:h-[80vh] w-full">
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
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Discover the Richness of French Literature
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
                Your bridge to the French-speaking world, right here in Nigeria.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link href="/shop">Start Shopping</Link>
            </Button>
            </div>
        </section>
    )
}
