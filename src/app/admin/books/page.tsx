'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { addBook, deleteBook, editBook, getBooks } from '@/lib/data';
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
import { PlusCircle, MoreHorizontal, Loader2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

function BookForm({ book, formId, onSubmit }: { book?: Book | null, formId: string, onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) {
    const [formData, setFormData] = useState({
        title: book?.title || '',
        author: book?.author || '',
        category: book?.category || '',
        price: book?.price || 0,
        description: book?.description || '',
        imageUrl: book?.imageUrl || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: id === 'price' ? parseFloat(value) : value }));
    };
    
    return (
        <form id={formId} onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" defaultValue={formData.title} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input id="author" name="author" defaultValue={formData.author} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={formData.category} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="price">Price</Label>
                <Input id="price" name="price" type="number" defaultValue={formData.price} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="imageUrl">Cover Image URL</Label>
                <Input id="imageUrl" name="imageUrl" defaultValue={formData.imageUrl} placeholder="https://example.com/image.jpg"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" defaultValue={formData.description} />
            </div>
        </form>
    )
}

export default function BooksDashboardPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();
    const formId = 'book-form';

    const fetchBooks = async () => {
        setIsLoading(true);
        try {
            const fetchedBooks = await getBooks();
            setBooks(fetchedBooks);
        } catch (error: any) {
            console.error("Failed to fetch books:", error);
            toast({ title: 'Error', description: error.message || 'Could not fetch books.', variant: 'destructive' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleOpenDialog = (book: Book | null = null) => {
        setEditingBook(book);
        setDialogOpen(true);
    }
    
    const closeDialog = () => setDialogOpen(false);

    const handleSave = async (bookData: any) => {
        if(editingBook) {
            await editBook({ ...editingBook, ...bookData });
        } else {
            await addBook(bookData);
        }
        fetchBooks(); // Re-fetch books to update the list
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSaving(true);
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        const bookData = {
            ...data,
            price: parseFloat(data.price as string),
        };

        try {
            await handleSave(bookData);
            toast({ title: 'Success', description: `Book ${editingBook ? 'updated' : 'added'} successfully.` });
            closeDialog();
        } catch (error: any) {
            console.error(error);
            toast({ title: 'Error', description: error.message || 'Failed to save book.', variant: 'destructive' });
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteBook(id);
            fetchBooks();
            toast({ title: 'Success', description: 'Book deleted successfully.' });
        } catch (error: any) {
            console.error(error);
            toast({ title: 'Error', description: error.message || 'Failed to delete book.', variant: 'destructive' });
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
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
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
                        src={book.imageUrl || 'https://picsum.photos/seed/book/64/64'}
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
                                <AlertDialogAction onClick={() => handleDelete(book.id)}>Continue</AlertDialogAction>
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
          )}
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90svh] flex flex-col">
          <DialogHeader>
            <DialogTitle>{editingBook ? 'Edit Book' : 'Add Book'}</DialogTitle>
            <DialogDescription>
              {editingBook ? 'Make changes to this book.' : 'Add a new book to your catalog.'}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="pr-4 -mr-4 flex-grow">
              <BookForm book={editingBook} onSubmit={handleSubmit} formId={formId} />
          </ScrollArea>
          <DialogFooter>
              <Button variant="outline" onClick={closeDialog}>Cancel</Button>
              <Button type="submit" form={formId} disabled={isSaving}>
                  {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save
              </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

    