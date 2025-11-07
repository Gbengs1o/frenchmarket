import Link from 'next/link';
import type { Post } from '@/lib/types';
import { BlogPostCard } from '@/components/blog-post-card';
import { Button } from '@/components/ui/button';

interface LatestPostsProps {
    posts: Post[];
}

export function LatestPosts({ posts }: LatestPostsProps) {
    return (
        <section className="bg-card py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">From Our Blog</h2>
                    <p className="mt-2 text-muted-foreground text-lg">Cultural insights and literary discussions.</p>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {posts.map(post => (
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
    )
}
