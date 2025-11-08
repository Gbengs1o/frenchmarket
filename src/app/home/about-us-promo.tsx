import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export function AboutUsPromo() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us');

    return (
        <section className="bg-secondary/50">
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="font-headline text-3xl md:text-4xl font-bold">Connecting Cultures</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Born from a passion for literature, our mission is to bridge the cultural gap between Nigeria and the Francophone world. We believe stories are the most powerful way to foster understanding and connection.
                        </p>
                        <Button asChild className="mt-6" size="lg">
                            <Link href="/about">Discover Our Story</Link>
                        </Button>
                    </div>
                    <div className="order-1 md:order-2">
                        {aboutImage && (
                            <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg">
                                <Image
                                    src={aboutImage.imageUrl}
                                    alt={aboutImage.description}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    data-ai-hint={aboutImage.imageHint}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
