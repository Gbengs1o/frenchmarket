import Image from 'next/image';
import Link from 'next/link';

import { getBooks, getBlogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { BookCard } from '@/components/book-card';
import { Button } from '@/components/ui/button';
import { BlogPostCard } from '@/components/blog-post-card';

export default async function Home() {
  const allBooks = await getBooks();
  const allPosts = await getBlogPosts();
  
  const featuredBooks = allBooks.slice(0, 4);
  const latestPosts = allPosts.slice(0, 2);
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');

  return (
    <div className="flex flex-col gap-16 md:gap-24">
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

      <section className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Books</h2>
          <p className="mt-2 text-muted-foreground text-lg">Handpicked for our Nigerian readers.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/shop">View All Books</Link>
          </Button>
        </div>
      </section>
      
      <section className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">From Our Blog</h2>
            <p className="mt-2 text-muted-foreground text-lg">Cultural insights and literary discussions.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {latestPosts.map(post => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/blog">Read More</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
