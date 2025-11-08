'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, UserCircle } from 'lucide-react';
import { FrenchMarketLogo } from '@/components/icons/french-market-logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/cart-context';
import { motion, AnimatePresence } from 'framer-motion';

// --- Reusable Main Navigation Links ---
const mainNavLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
];

// --- Animated Hamburger/Close Icon ---
const AnimatedHamburgerButton = ({ isOpen, onClick }) => {
  const topVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 5 },
  };
  const middleVariants = {
    closed: { opacity: 1 },
    open: { opacity: 0 },
  };
  const bottomVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -5 },
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="md:hidden z-50"
      onClick={onClick}
      aria-label="Toggle Menu"
    >
      <motion.div className="w-5 h-5 flex flex-col justify-between">
        <motion.span
          variants={topVariants}
          animate={isOpen ? 'open' : 'closed'}
          className="block h-0.5 w-full bg-gray-800"
        />
        <motion.span
          variants={middleVariants}
          animate={isOpen ? 'open' : 'closed'}
          className="block h-0.5 w-full bg-gray-800"
        />
        <motion.span
          variants={bottomVariants}
          animate={isOpen ? 'open' : 'closed'}
          className="block h-0.5 w-full bg-gray-800"
        />
      </motion.div>
    </Button>
  );
};


// --- The Main Header Component ---
export function SiteHeader() {
  const pathname = usePathname();
  const { cart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [isAdminButtonVisible, setIsAdminButtonVisible] = useState(false);


  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // --- Scroll Detection Effect ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Lock Body Scroll when Mobile Menu is Open ---
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);
  
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleHeaderClick = (e: React.MouseEvent<HTMLElement>) => {
    // Only count clicks on the header container itself, not on links/buttons inside it
    if (e.target === e.currentTarget) {
        const newCount = adminClickCount + 1;
        setAdminClickCount(newCount);
        if (newCount >= 5) {
            setIsAdminButtonVisible(true);
        }
    }
  };
  
  // --- Reusable NavLink for Desktop ---
  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = pathname === href;
    return (
        <Link
          href={href}
          className="relative px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-primary"
        >
        {children}
        {isActive && (
            <motion.div
                layoutId="active-nav-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
            />
        )}
        </Link>
    );
  };

  return (
    <>
      <header 
        onClick={handleHeaderClick}
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled 
            ? "border-b border-gray-200 bg-white/80 backdrop-blur-lg shadow-sm" 
            : "bg-transparent"
        )}
      >
        <div className="container flex h-16 items-center">
          {/* Left Aligned: Logo */}
          <Link href="/" className="flex items-center space-x-2 mr-6">
            <FrenchMarketLogo className="h-8 w-auto" />
            <span className="hidden sm:inline-block font-headline text-xl font-bold text-gray-900">
              FrenchMarket
            </span>
          </Link>

          {/* Center Aligned: Main Navigation (Desktop) */}
          <nav className="hidden md:flex flex-1 justify-center items-center gap-2">
            {mainNavLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Aligned: Actions */}
          <div className="flex flex-1 items-center justify-end space-x-1">
            <Link href="/cart">
              <Button variant="ghost" size="icon" aria-label="Shopping Cart">
                <div className="relative">
                  <ShoppingCart className="h-5 w-5 text-gray-800" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {cartItemCount}
                    </span>
                  )}
                </div>
              </Button>
            </Link>
            {isAdminButtonVisible && (
                <Link href="/admin/login">
                <Button variant="ghost" size="icon" aria-label="Admin Dashboard">
                    <UserCircle className="h-5 w-5 text-gray-800" />
                </Button>
                </Link>
            )}
            
            {/* --- Mobile Menu Trigger --- */}
            <AnimatedHamburgerButton isOpen={isMobileMenuOpen} onClick={toggleMobileMenu} />
          </div>
        </div>
      </header>

      {/* --- Mobile Menu Overlay --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-white"
          >
            <motion.div 
              className="container h-full flex flex-col justify-center items-center"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 120 }}
            >
              <nav className="flex flex-col items-center gap-8">
                {mainNavLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={toggleMobileMenu}
                      className={cn(
                        "text-3xl font-medium tracking-tight transition-colors hover:text-primary",
                        pathname === link.href ? "text-primary" : "text-gray-900"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
