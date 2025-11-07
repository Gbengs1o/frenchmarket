import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Book, Post } from './types';

const booksData: Book[] = [
  {
    id: '1',
    slug: 'l-etranger',
    title: 'L\'Étranger',
    author: 'Albert Camus',
    description: 'A gripping novel about a man who is emotionally detached from society.',
    price: 15.99,
    category: 'Classic',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-1')?.imageHint || '',
  },
  {
    id: '2',
    slug: 'le-petit-prince',
    title: 'Le Petit Prince',
    author: 'Antoine de Saint-Exupéry',
    description: 'A timeless story about a young prince who travels the universe.',
    price: 12.50,
    category: 'Children',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-5')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-5')?.imageHint || '',
  },
  {
    id: '3',
    slug: 'vingt-mille-lieues-sous-les-mers',
    title: 'Vingt mille lieues sous les mers',
    author: 'Jules Verne',
    description: 'An adventure novel that takes you deep into the ocean with Captain Nemo.',
    price: 18.00,
    category: 'Adventure',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-3')?.imageHint || '',
  },
  {
    id: '4',
    slug: 'la-gloire-de-mon-pere',
    title: 'La Gloire de mon Père',
    author: 'Marcel Pagnol',
    description: 'A heartwarming memoir about childhood summers in Provence.',
    price: 14.75,
    category: 'Memoir',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-7')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-7')?.imageHint || '',
  },
  {
    id: '5',
    slug: 'le-deuxieme-sexe',
    title: 'Le Deuxième Sexe',
    author: 'Simone de Beauvoir',
    description: 'A foundational text of second-wave feminism.',
    price: 25.00,
    category: 'Non-Fiction',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-6')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-6')?.imageHint || '',
  },
  {
    id: '6',
    slug: 'les-miserables',
    title: 'Les Misérables',
    author: 'Victor Hugo',
    description: 'An epic historical novel that follows the lives of several characters in 19th-century France.',
    price: 29.99,
    category: 'Classic',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-1')?.imageHint || '',
  },
  {
    id: '7',
    slug: 'candide',
    title: 'Candide',
    author: 'Voltaire',
    description: 'A French satire that criticizes Leibniz\'s philosophy of optimism.',
    price: 11.99,
    category: 'Classic',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-2')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-2')?.imageHint || '',
  },
  {
    id: '8',
    slug: 'les-fleurs-du-mal',
    title: 'Les Fleurs du Mal',
    author: 'Charles Baudelaire',
    description: 'A volume of French poetry that captures the changing nature of beauty in modern Paris.',
    price: 16.50,
    category: 'Poetry',
    imageUrl: PlaceHolderImages.find(p => p.id === 'book-8')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'book-8')?.imageHint || '',
  },
];

const blogPostsData: Post[] = [
  {
    id: '1',
    slug: 'why-learn-french-in-nigeria',
    title: 'Why Learning French is a Superpower in Nigeria',
    excerpt: 'Discover the professional and personal benefits of becoming bilingual in a country surrounded by Francophone neighbors.',
    content: 'Full content of the blog post about learning French in Nigeria. It would discuss economic ties, cultural exchange, and personal growth opportunities.',
    author: 'Admin',
    date: '2023-10-26T10:00:00Z',
    imageUrl: PlaceHolderImages.find(p => p.id === 'blog-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'blog-1')?.imageHint || '',
  },
  {
    id: '2',
    slug: 'exploring-camus',
    title: 'A Beginner\'s Guide to Albert Camus',
    excerpt: 'Dive into the world of one of the most influential philosophers and writers of the 20th century.',
    content: 'Full content of the blog post exploring Albert Camus\'s major works and philosophical ideas, such as absurdism.',
    author: 'Admin',
    date: '2023-11-05T14:30:00Z',
    imageUrl: PlaceHolderImages.find(p => p.id === 'blog-2')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'blog-2')?.imageHint || '',
  },
  {
    id: '3',
    slug: 'a-taste-of-paris',
    title: 'A Taste of Paris: Beyond the Eiffel Tower',
    excerpt: 'From hidden bookstores to quaint cafes, we explore the literary heart of Paris.',
    content: 'Full content about Parisian culture, focusing on its rich literary history and places that book lovers would enjoy.',
    author: 'Admin',
    date: '2023-11-15T11:00:00Z',
    imageUrl: PlaceHolderImages.find(p => p.id === 'blog-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'blog-3')?.imageHint || '',
  },
];

export function getBooks(): Book[] {
  return booksData;
}

export function getBookBySlug(slug: string): Book | undefined {
  return booksData.find(book => book.slug === slug);
}

export function getBlogPosts(): Post[] {
  return blogPostsData;
}

export function getPostBySlug(slug: string): Post | undefined {
  return blogPostsData.find(post => post.slug === slug);
}
