import Link from 'next/link';
import type { Book } from '@/lib/types';
import { BookCard } from '@/components/book-card';
import { Button } from '@/components/ui/button';

interface FeaturedBooksProps {
    books: Book[];
}

export function FeaturedBooks({ books }: FeaturedBooksProps) {
    return (
        <section id="featured-books" className="container mx-auto px-4 py-16">
            <div className="text-center">
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Books</h2>
                <p className="mt-2 text-muted-foreground text-lg">Handpicked for our Nigerian readers.</p>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {books.map(book => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
            <div className="mt-8 text-center">
                <Button asChild variant="outline">
                    <Link href="/shop">View All Books</Link>
                </Button>
            </div>
        </section>
    )
}
