'use client';
import { useState } from 'react';
import { useFormState } from 'react-dom';
import { getBlogPosts } from '@/lib/data';
import type { Post } from '@/lib/types';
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
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlusCircle, MoreHorizontal, Loader2, Wand2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { generateDraftAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

const initialPosts = getBlogPosts();

function AiDraftGenerator({ onDraftGenerated }: { onDraftGenerated: (draft: string) => void }) {
    const initialState = { message: null, draft: '', errors: {} };
    const [state, dispatch] = useFormState(generateDraftAction, initialState);
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const handleFormAction = async (formData: FormData) => {
        setIsSubmitting(true);
        const result = await generateDraftAction(state, formData);
        setIsSubmitting(false);

        if (result?.draft) {
            onDraftGenerated(result.draft);
            toast({ title: "Success", description: "AI draft has been generated and added to the content." });
        } else if (result?.message && !result.draft) {
             toast({ title: "Error", description: result.message, variant: 'destructive' });
        }
    };
    
    return (
        <Card className="bg-muted/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><Wand2 className="h-5 w-5 text-primary" /> AI Draft Generator</CardTitle>
                <CardDescription>Generate a starting point for your blog post.</CardDescription>
            </CardHeader>
            <CardContent>
                <form action={handleFormAction} className="space-y-4">
                    <div>
                        <Label htmlFor="topic">Topic or Keywords</Label>
                        <Input id="topic" name="topic" placeholder="e.g., 'The influence of Victor Hugo'" />
                    </div>
                    <div>
                        <Label htmlFor="language">Language</Label>
                        <Select name="language" defaultValue="English">
                            <SelectTrigger>
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="English">English</SelectItem>
                                <SelectItem value="French">French</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Generate Draft
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}


function PostForm({ post, onSave, closeDialog }: { post?: Post | null, onSave: (post: any) => void, closeDialog: () => void }) {
    const [formData, setFormData] = useState({
        title: post?.title || '',
        author: post?.author || 'Admin',
        excerpt: post?.excerpt || '',
        content: post?.content || ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };
    
    const handleDraftGenerated = (draft: string) => {
        setFormData(prev => ({ ...prev, content: draft }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, date: new Date().toISOString() });
        closeDialog();
    };
    
    return (
        <div className="grid md:grid-cols-3 gap-8">
            <form onSubmit={handleSubmit} className="md:col-span-2 space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={formData.title} onChange={handleChange} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="excerpt">Excerpt</Label>
                    <Textarea id="excerpt" value={formData.excerpt} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <Textarea id="content" value={formData.content} onChange={handleChange} rows={10} />
                </div>
                <DialogFooter>
                    <Button type="submit">Save Post</Button>
                </DialogFooter>
            </form>
            <div className="md:col-span-1">
                <AiDraftGenerator onDraftGenerated={handleDraftGenerated} />
            </div>
        </div>
    )
}

export default function BlogDashboardPage() {
    const [posts, setPosts] = useState<Post[]>(initialPosts);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [editingPost, setEditingPost] = useState<Post | null>(null);

    const handleOpenDialog = (post: Post | null = null) => {
        setEditingPost(post);
        setDialogOpen(true);
    }
    
    const closeDialog = () => setDialogOpen(false);

    const handleSave = (postData: any) => {
        if(editingPost) {
            setPosts(prev => prev.map(p => p.id === editingPost.id ? { ...editingPost, ...postData } : p));
        } else {
            const newPost: Post = {
                ...postData,
                id: (posts.length + 1).toString(),
                slug: postData.title.toLowerCase().replace(/\s+/g, '-'),
                imageUrl: 'https://picsum.photos/seed/newpost/1200/800',
                imageHint: 'new post',
            };
            setPosts(prev => [newPost, ...prev]);
        }
    };

    const deletePost = (id: string) => {
        setPosts(prev => prev.filter(p => p.id !== id));
    };


  return (
    <>
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-bold">Blog Posts</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" onClick={() => handleOpenDialog()}>
            <PlusCircle className="h-4 w-4 mr-2" />
            New Post
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Content Management</CardTitle>
          <CardDescription>
            Create, edit, and manage your blog posts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.title}</TableCell>
                  <TableCell>{post.author}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(new Date(post.date), 'MMMM d, yyyy')}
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
                        <DropdownMenuItem onClick={() => handleOpenDialog(post)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => deletePost(post.id)} className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen} >
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>{editingPost ? 'Edit Post' : 'Create New Post'}</DialogTitle>
          </DialogHeader>
          <div className="flex-grow overflow-auto p-1">
            <PostForm post={editingPost} onSave={handleSave} closeDialog={closeDialog} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
