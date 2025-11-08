import Link from 'next/link';
import { FrenchMarketLogo } from './icons/french-market-logo';

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <FrenchMarketLogo className="h-10" />
              <span className="font-headline text-xl font-bold">FrenchMarket</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Connecting cultures through the pages of literature.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className="font-semibold tracking-wider">Navigation</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/shop" className="text-sm text-muted-foreground hover:text-primary">Shop</Link></li>
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-primary">Blog</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FrenchMarket. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
