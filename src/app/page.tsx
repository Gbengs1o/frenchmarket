import { getBooks, getBlogPosts } from '@/lib/data';
import { BeruitHero } from '@/components/home/hero';
import { FeaturedBooks } from '@/app/home/featured-books';
import { LatestPosts } from '@/app/home/latest-posts';

export default async function Home() {
  const allBooks = await getBooks();
  const allPosts = await getBlogPosts();
  
  const featuredBooks = allBooks.slice(0, 4);
  const latestPosts = allPosts.slice(0, 2);

  return (
    <>
      <BeruitHero />
      <div className="flex flex-col gap-16 md:gap-24">
        <FeaturedBooks books={featuredBooks} />
        <LatestPosts posts={latestPosts} />
      </div>
    </>
  );
}
