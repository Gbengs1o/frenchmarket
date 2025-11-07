import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Book, Post } from './types';
import { initializeFirebase } from '@/firebase';
import { collection, getDocs, getDoc, doc, addDoc, setDoc, deleteDoc, query, where, limit } from 'firebase/firestore';

// Helper function to create a slug from a title
const createSlug = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

// --- Book Functions ---

export async function getBooks(): Promise<Book[]> {
  const { firestore } = initializeFirebase();
  const booksCol = collection(firestore, 'books');
  const bookSnapshot = await getDocs(booksCol);
  const bookList = bookSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Book));
  return bookList;
}

export async function getBookBySlug(slug: string): Promise<Book | undefined> {
  const { firestore } = initializeFirebase();
  const booksCol = collection(firestore, 'books');
  const q = query(booksCol, where("slug", "==", slug), limit(1));
  const bookSnapshot = await getDocs(q);
  if (bookSnapshot.empty) {
    return undefined;
  }
  const bookDoc = bookSnapshot.docs[0];
  return { id: bookDoc.id, ...bookDoc.data() } as Book;
}

export async function addBook(bookData: Omit<Book, 'id' | 'slug' | 'imageUrl' | 'imageHint'>): Promise<string> {
  const { firestore } = initializeFirebase();
  const slug = createSlug(bookData.title);
  const newBook: Omit<Book, 'id'> = {
    ...bookData,
    slug,
    imageUrl: 'https://picsum.photos/seed/newbook/600/800',
    imageHint: 'new book',
  }
  const docRef = await addDoc(collection(firestore, 'books'), newBook);
  return docRef.id;
}

export async function editBook(bookData: Book): Promise<void> {
  const { firestore } = initializeFirebase();
  const bookRef = doc(firestore, 'books', bookData.id);
  // Make a copy to avoid passing the id field to Firestore
  const { id, ...dataToSave } = bookData;
  const slug = createSlug(dataToSave.title);
  await setDoc(bookRef, { ...dataToSave, slug }, { merge: true });
}

export async function deleteBook(id: string): Promise<void> {
  const { firestore } = initializeFirebase();
  await deleteDoc(doc(firestore, 'books', id));
}


// --- Blog Post Functions ---

export async function getBlogPosts(): Promise<Post[]> {
  const { firestore } = initializeFirebase();
  const postsCol = collection(firestore, 'posts');
  const postSnapshot = await getDocs(postsCol);
  const postList = postSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
  // Sort posts by date descending
  postList.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return postList;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const { firestore } = initializeFirebase();
  const postsCol = collection(firestore, 'posts');
  const q = query(postsCol, where("slug", "==", slug), limit(1));
  const postSnapshot = await getDocs(q);
  if (postSnapshot.empty) {
      return undefined;
  }
  const postDoc = postSnapshot.docs[0];
  return { id: postDoc.id, ...postDoc.data() } as Post;
}


export async function addPost(postData: Omit<Post, 'id' | 'slug' | 'imageUrl' | 'imageHint'>): Promise<string> {
  const { firestore } = initializeFirebase();
  const slug = createSlug(postData.title);
  const newPost: Omit<Post, 'id'> = {
    ...postData,
    slug,
    imageUrl: 'https://picsum.photos/seed/newpost/1200/800',
    imageHint: 'new post',
    date: new Date().toISOString(),
  }
  const docRef = await addDoc(collection(firestore, 'posts'), newPost);
  return docRef.id;
}

export async function editPost(postData: Post): Promise<void> {
  const { firestore } = initializeFirebase();
  const postRef = doc(firestore, 'posts', postData.id);
  const { id, ...dataToSave } = postData;
  const slug = createSlug(dataToSave.title);
  await setDoc(postRef, { ...dataToSave, slug }, { merge: true });
}

export async function deletePost(id: string): Promise<void> {
  const { firestore } = initializeFirebase();
  await deleteDoc(doc(firestore, 'posts', id));
}
