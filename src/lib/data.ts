import type { Book, Post } from './types';
import { initializeFirebase } from '@/firebase';
import { collection, getDocs, getDoc, doc, addDoc, setDoc, deleteDoc, query, where, limit } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


// Helper function to create a slug from a title
const createSlug = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

// --- Storage Functions ---
export async function uploadFile(file: File, path: string): Promise<string> {
    const { app } = initializeFirebase();
    const storage = getStorage(app);
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
}


// --- Book Functions ---

export async function getBooks(): Promise<Book[]> {
  const { firestore } = initializeFirebase();
  const booksCol = collection(firestore, 'books');
  return getDocs(booksCol)
    .then(bookSnapshot => bookSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Book)))
    .catch(e => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: booksCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      // re-throw the original error after emitting the detailed one
      throw e;
    });
}

export async function getBookBySlug(slug: string): Promise<Book | undefined> {
  const { firestore } = initializeFirebase();
  const booksCol = collection(firestore, 'books');
  const q = query(booksCol, where("slug", "==", slug), limit(1));
  return getDocs(q)
    .then(bookSnapshot => {
      if (bookSnapshot.empty) {
        return undefined;
      }
      const bookDoc = bookSnapshot.docs[0];
      return { id: bookDoc.id, ...bookDoc.data() } as Book;
    })
    .catch(e => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: booksCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      throw e;
    });
}

export function addBook(bookData: Omit<Book, 'id' | 'slug' | 'imageHint'>) {
  const { firestore } = initializeFirebase();
  const slug = createSlug(bookData.title);
  const newBook: Omit<Book, 'id'> = {
    ...bookData,
    slug,
    imageUrl: bookData.imageUrl || `https://picsum.photos/seed/${slug}/600/800`,
    imageHint: 'book cover',
  }
  const booksCollection = collection(firestore, 'books');
  
  return addDoc(booksCollection, newBook)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: booksCollection.path,
          operation: 'create',
          requestResourceData: newBook,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function editBook(bookData: Book) {
  const { firestore } = initializeFirebase();
  const bookRef = doc(firestore, 'books', bookData.id);
  const { id, ...dataToSave } = bookData;
  const slug = createSlug(dataToSave.title);
  const finalData = { ...dataToSave, slug };
  
  return setDoc(bookRef, finalData, { merge: true })
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: bookRef.path,
          operation: 'update',
          requestResourceData: finalData,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function deleteBook(id: string) {
  const { firestore } = initializeFirebase();
  const bookRef = doc(firestore, 'books', id);
  return deleteDoc(bookRef)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: bookRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}


// --- Blog Post Functions ---

export async function getBlogPosts(): Promise<Post[]> {
  const { firestore } = initializeFirebase();
  const postsCol = collection(firestore, 'posts');
  return getDocs(postsCol)
    .then(postSnapshot => {
      const postList = postSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
      postList.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      return postList;
    })
    .catch(e => {
       if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postsCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      throw e;
    });
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const { firestore } = initializeFirebase();
  const postsCol = collection(firestore, 'posts');
  const q = query(postsCol, where("slug", "==", slug), limit(1));
  return getDocs(q)
    .then(postSnapshot => {
      if (postSnapshot.empty) {
          return undefined;
      }
      const postDoc = postSnapshot.docs[0];
      return { id: postDoc.id, ...postDoc.data() } as Post;
    })
    .catch(e => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postsCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      throw e;
    });
}


export function addPost(postData: Omit<Post, 'id' | 'slug' | 'imageHint' | 'date'>) {
  const { firestore } = initializeFirebase();
  const slug = createSlug(postData.title);
  const newPost: Omit<Post, 'id'> = {
    ...postData,
    slug,
    imageUrl: postData.imageUrl || `https://picsum.photos/seed/${slug}/1200/800`,
    imageHint: 'blog post',
    date: new Date().toISOString(),
  }
  const postsCollection = collection(firestore, 'posts');
  return addDoc(postsCollection, newPost)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postsCollection.path,
          operation: 'create',
          requestResourceData: newPost,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function editPost(postData: Post) {
  const { firestore } = initializeFirebase();
  const postRef = doc(firestore, 'posts', postData.id);
  const { id, ...dataToSave } = postData;
  const slug = createSlug(dataToSave.title);
  const finalData = { ...dataToSave, slug };
  return setDoc(postRef, finalData, { merge: true })
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postRef.path,
          operation: 'update',
          requestResourceData: finalData,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function deletePost(id: string) {
  const { firestore } = initializeFirebase();
  const postRef = doc(firestore, 'posts', id);
  return deleteDoc(postRef)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}
