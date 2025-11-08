import Link from 'next/link';
import { BookMarked, Newspaper, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  return (
    <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the FrenchMarket admin panel.</p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Manage Books</CardTitle>
                    <BookMarked className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        Add, edit, or delete books from the shop catalog.
                    </CardDescription>
                    <Button asChild className="mt-4">
                        <Link href="/admin/books">Go to Books</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Manage Blog</CardTitle>
                    <Newspaper className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        Create, edit, and publish new blog posts.
                    </CardDescription>
                    <Button asChild className="mt-4">
                        <Link href="/admin/blog">Go to Blog</Link>
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Application Settings</CardTitle>
                    <Settings className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        Configure settings like the contact form email.
                    </CardDescription>
                    <Button asChild className="mt-4">
                        <Link href="/admin/settings">Go to Settings</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
