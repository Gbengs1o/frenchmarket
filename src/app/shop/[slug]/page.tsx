import { getBookBySlug, getBooks } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { AddToCartButton } from './add-to-cart';
import { Badge } from '@/components/ui/badge';
import { BookCard } from '@/components/book-card';
import { BuyNowButton } from './buy-now-button';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = await getBookBySlug(params.slug);

  if (!book) {
    return {
      title: 'Book Not Found',
    };
  }

  return {
    title: `${book.title} | FrenchMarket`,
    description: book.description,
  };
}

export async function generateStaticParams() {
    const books = await getBooks();
    return books.map((book) => ({
      slug: book.slug,
    }));
}


export default async function BookPage({ params }: Props) {
  const book = await getBookBySlug(params.slug);

  if (!book) {
    notFound();
  }
  
  const allBooks = await getBooks();
  const relatedBooks = allBooks
    .filter(b => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  return (
    <div>
        <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="aspect-[3/4] relative rounded-lg overflow-hidden shadow-lg">
            <Image
                src={book.imageUrl}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={book.imageHint}
                priority
            />
            </div>
            <div>
            <Badge variant="secondary">{book.category}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold mt-2">{book.title}</h1>
            <p className="mt-2 text-xl text-muted-foreground">by {book.author}</p>
            <p className="mt-6 text-2xl font-bold text-primary">₦{book.price.toFixed(2)}</p>
            <div className="prose prose-lg max-w-none mt-6 text-foreground">
                <p>{book.description}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <AddToCartButton book={book} />
              <BuyNowButton book={book} />
            </div>
            </div>
        </div>
        </div>
        
        {relatedBooks.length > 0 && (
            <section className="bg-card py-16 md:py-24">
                <div className="container mx-auto px-4">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Related Books</h2>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {relatedBooks.map(relatedBook => (
                        <BookCard key={relatedBook.id} book={relatedBook} />
                    ))}
                </div>
                </div>
            </section>
        )}
    </div>
  );
}
