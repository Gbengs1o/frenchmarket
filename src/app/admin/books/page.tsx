'use client';
import { useState, useEffect } from 'react';
import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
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
import { PlusCircle, MoreHorizontal, Loader2, ArrowLeft, ArrowRight } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

const formSteps = [
    { id: 'title', label: 'Title', component: Input, props: { placeholder: "e.g., L'Étranger" } },
    { id: 'author', label: 'Author', component: Input, props: { placeholder: "e.g., Albert Camus" } },
    { id: 'category', label: 'Category', component: Input, props: { placeholder: "e.g., Fiction" } },
    { id: 'price', label: 'Price', component: Input, props: { type: 'number', min: '0' } },
    { id: 'imageUrl', label: 'Cover Image URL', component: Input, props: { placeholder: "https://example.com/image.jpg" } },
    { id: 'description', label: 'Description', component: Textarea, props: { rows: 4, placeholder: "A short summary of the book..." } },
];

function BookForm({ book, onSubmit, onCancel, isSaving }: { book?: Book | null, onSubmit: (data: any) => void, onCancel: () => void, isSaving: boolean }) {
    const [formData, setFormData] = useState<Partial<Book>>({});
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        if (book) {
            setFormData({
                title: book.title || '',
                author: book.author || '',
                category: book.category || '',
                price: book.price || 0,
                imageUrl: book.imageUrl || '',
                description: book.description || '',
            });
        } else {
            setFormData({
                title: '',
                author: '',
                category: '',
                price: 0,
                imageUrl: '',
                description: '',
            });
        }
    }, [book]);

    const handleNext = () => {
        if (currentStep < formSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    }
    
    const isCurrentStepValid = () => {
        const currentField = formSteps[currentStep].id as keyof Book;
        const value = formData[currentField];
        if (typeof value === 'string') return value.trim() !== '';
        if (typeof value === 'number') return value > 0;
        return value != null;
    }

    const progress = ((currentStep + 1) / formSteps.length) * 100;
    
    return (
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
             <div className="px-6 pt-2">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-muted-foreground mt-2 text-center">Step {currentStep + 1} of {formSteps.length}</p>
            </div>
            <div className="flex-grow p-6 overflow-hidden relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2"
                    >
                        <Label htmlFor={formSteps[currentStep].id} className="text-lg font-medium">{formSteps[currentStep].label}</Label>
                        {React.createElement(formSteps[currentStep].component, {
                            id: formSteps[currentStep].id,
                            name: formSteps[currentStep].id,
                            value: formData[formSteps[currentStep].id as keyof Book] || '',
                            onChange: handleChange,
                            autoFocus: true,
                            ...formSteps[currentStep].props
                        })}
                    </motion.div>
                </AnimatePresence>
            </div>
            <DialogFooter className="px-6 pb-6 pt-0">
                <div className="w-full flex justify-between items-center">
                    <Button variant="ghost" onClick={handlePrev} disabled={currentStep === 0}>
                        <ArrowLeft className="mr-2 h-4 w-4" /> Previous
                    </Button>
                    
                    {currentStep < formSteps.length - 1 ? (
                        <Button onClick={handleNext} disabled={!isCurrentStepValid()}>
                            Next <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    ) : (
                         <Button type="submit" disabled={isSaving || !isCurrentStepValid()}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isSaving ? 'Saving...' : 'Save Book'}
                        </Button>
                    )}
                </div>
            </DialogFooter>
        </form>
    );
}

export default function BooksDashboardPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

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

    const handleSave = async (data: any) => {
        setIsSaving(true);
        const bookData = {
            ...data,
            price: parseFloat(data.price as string),
        };

        try {
            if (editingBook) {
                await editBook({ ...editingBook, ...bookData });
            } else {
                await addBook(bookData);
            }
            fetchBooks();
            toast({ title: 'Success', description: `Book ${editingBook ? 'updated' : 'saved'} successfully.` });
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
        <DialogContent className="sm:max-w-md h-[400px] p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
            <DialogDescription>
              {editingBook ? 'Make changes to this book.' : 'Fill out the details for the new book.'}
            </DialogDescription>
          </DialogHeader>
          <BookForm 
            book={editingBook} 
            onSubmit={handleSave} 
            onCancel={closeDialog}
            isSaving={isSaving}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
