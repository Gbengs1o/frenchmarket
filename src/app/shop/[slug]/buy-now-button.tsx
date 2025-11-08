'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Book } from '@/lib/types';
import { Send } from 'lucide-react';

export function BuyNowButton({ book }: { book: Book }) {
  const { toast } = useToast();

  const handleBuyNow = () => {
    const phoneNumber = '2347032776441';
    const message = `Hello! I'd like to buy the book "${book.title}" for ₦${book.price.toFixed(2)}.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');

    toast({
      title: "Redirecting to WhatsApp",
      description: "Complete your purchase securely on WhatsApp.",
    });
  };

  return (
    <Button size="lg" variant="outline" className="mt-8 w-full md:w-auto" onClick={handleBuyNow}>
      <Send className="mr-2 h-5 w-5" />
      Buy Now
    </Button>
  );
}
