import { getBlogPosts } from '@/lib/data';
import { BlogPostCard } from '@/components/blog-post-card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog | FrenchMarket',
    description: 'Explore articles on French literature, culture, and language learning.',
};

export default async function BlogPage() {
    const posts = await getBlogPosts();

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Blog</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Insights on literature, culture, and the art of language.
                </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map(post => (
                    <BlogPostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}
