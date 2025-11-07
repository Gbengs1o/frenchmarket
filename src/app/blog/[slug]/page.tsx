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
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Marché Nigérian-Français`,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
    const posts = getBlogPosts();
    return posts.map((post) => ({
      slug: post.slug,
    }));
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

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
            
            <div className="prose prose-lg max-w-none mx-auto mt-8 text-foreground">
                <p className="lead">{post.excerpt}</p>
                <p>{post.content}</p>
                 {/* This is a placeholder for more content */}
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.</p>
                <p>Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh.</p>
            </div>
        </div>
    </article>
  );
}
