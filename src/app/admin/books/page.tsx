'use client';
import { useState } from 'react';
import Image from 'next/image';
import { getBooks } from '@/lib/data';
import type { Book } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const initialBooks = getBooks();

// Mock book data management
// In a real app, this would be handled by server actions updating a database
const useBookManager = () => {
    const [books, setBooks] = useState<Book[]>(initialBooks);

    const addBook = (book: Omit<Book, 'id' | 'slug' | 'imageUrl' | 'imageHint'>) => {
        const newBook: Book = {
            ...book,
            id: (books.length + 1).toString(),
            slug: book.title.toLowerCase().replace(/\s+/g, '-'),
            imageUrl: 'https://picsum.photos/seed/newbook/600/800',
            imageHint: 'new book',
        };
        setBooks(prev => [newBook, ...prev]);
    };

    const editBook = (updatedBook: Book) => {
        setBooks(prev => prev.map(b => b.id === updatedBook.id ? updatedBook : b));
    };

    const deleteBook = (id: string) => {
        setBooks(prev => prev.filter(b => b.id !== id));
    };

    return { books, addBook, editBook, deleteBook };
};


function BookForm({ book, onSave, closeDialog }: { book?: Book | null, onSave: (book: any) => void, closeDialog: () => void }) {
    const [formData, setFormData] = useState({
        title: book?.title || '',
        author: book?.author || '',
        category: book?.category || '',
        price: book?.price || 0,
        description: book?.description || ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: id === 'price' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        closeDialog();
    };
    
    return (
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">Title</Label>
                <Input id="title" value={formData.title} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="author" className="text-right">Author</Label>
                <Input id="author" value={formData.author} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">Category</Label>
                <Input id="category" value={formData.category} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Price</Label>
                <Input id="price" type="number" value={formData.price} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Description</Label>
                <Textarea id="description" value={formData.description} onChange={handleChange} className="col-span-3" />
            </div>
            <DialogFooter>
                <Button type="submit">Save changes</Button>
            </DialogFooter>
        </form>
    )
}

export default function BooksDashboardPage() {
    const { books, addBook, editBook, deleteBook } = useBookManager();
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    const handleOpenDialog = (book: Book | null = null) => {
        setEditingBook(book);
        setDialogOpen(true);
    }
    
    const closeDialog = () => setDialogOpen(false);

    const handleSave = (bookData: any) => {
        if(editingBook) {
            editBook({ ...editingBook, ...bookData });
        } else {
            addBook(bookData);
        }
    }

  return (
    <>
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-bold">Books</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" onClick={() => handleOpenDialog()}>
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Book
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Book Catalog</CardTitle>
          <CardDescription>
            Manage your products and view their sales performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Image</span>
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="hidden md:table-cell">Price</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {books.map((book) => (
                <TableRow key={book.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={book.title}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={book.imageUrl}
                      width="64"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.category}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    ₦{book.price.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleOpenDialog(book)}>Edit</DropdownMenuItem>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" className="w-full justify-start text-sm p-2 font-normal text-destructive hover:text-destructive">Delete</Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the book.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteBook(book.id)}>Continue</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingBook ? 'Edit Book' : 'Add Book'}</DialogTitle>
            <DialogDescription>
              {editingBook ? 'Make changes to this book.' : 'Add a new book to your catalog.'}
            </DialogDescription>
          </DialogHeader>
          <BookForm book={editingBook} onSave={handleSave} closeDialog={closeDialog} />
        </DialogContent>
      </Dialog>
    </>
  );
}
