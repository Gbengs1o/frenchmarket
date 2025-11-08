'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingCart, UserCircle } from 'lucide-react';
import { FrenchMarketLogo } from '@/components/icons/french-market-logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/cart-context';
import { motion } from 'framer-motion';

const mainNavLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/about',label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { cart } = useCart();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = pathname === href;
    return (
        <Link
        href={href}
        className={cn(
            "relative text-sm font-medium text-gray-800 transition-colors hover:text-primary"
        )}
        >
        {children}
        {isActive && (
            <motion.div
                layoutId="active-nav-underline"
                className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-primary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            />
        )}
        </Link>
    );
  };

  const MobileNavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        "block py-2 text-lg font-medium transition-colors hover:text-primary",
        pathname === href ? "text-primary" : "text-gray-800"
      )}
    >
      {children}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white">
      <div className="container flex h-16 items-center">
        {/* Left Aligned: Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <FrenchMarketLogo className="h-8 md:h-10" />
            <span className="font-headline text-xl font-bold text-gray-900">
              FrenchMarket
            </span>
          </Link>
        </div>

        {/* Center Aligned: Main Navigation */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-6">
          {mainNavLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Aligned: Actions */}
        <div className="flex items-center justify-end md:w-auto ml-auto">
          <nav className="flex items-center space-x-1">
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <div className="relative">
                  <ShoppingCart className="h-5 w-5 text-gray-800" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <span className="sr-only">Shopping Cart</span>
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="ghost" size="icon">
                  <UserCircle className="h-5 w-5 text-gray-800" />
                <span className="sr-only">Admin Dashboard</span>
              </Button>
            </Link>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5 text-gray-800" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-white">
                <nav className="grid gap-6 text-lg font-medium mt-8">
                  <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                    <FrenchMarketLogo className="h-8" />
                  </Link>
                  {mainNavLinks.map((link) => (
                    <MobileNavLink key={link.href} href={link.href}>
                      {link.label}
                    </MobileNavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </nav>
        </div>
      </div>
    </header>
  );
}