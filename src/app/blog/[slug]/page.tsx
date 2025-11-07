import { getPostBySlug, getBlogPosts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Metadata } from 'next';
import { CalendarIcon, UserIcon } from 'lucide-react';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | FrenchMarket`,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
    const posts = await getBlogPosts();
    return posts.map((post) => ({
      slug: post.slug,
    }));
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
            <header className="text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">{post.title}</h1>
                <div className="mt-4 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4" />
                        <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <time dateTime={post.date}>{format(new Date(post.date), 'MMMM d, yyyy')}</time>
                    </div>
                </div>
            </header>

            {post.imageUrl && (
                <div className="relative aspect-video mt-8 rounded-lg overflow-hidden shadow-lg">
                    <Image
                        src={post.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                        data-ai-hint={post.imageHint}
                        priority
                    />
                </div>
            )}
            
            <div className="prose prose-lg max-w-none mx-auto mt-8 text-foreground" dangerouslySetInnerHTML={{ __html: post.content }}>
            </div>
        </div>
    </article>
  );
}
