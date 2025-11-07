'use client'

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

// --- Data for our two slides ---
const slidesData = [
  {
    id: 1,
    slideNumber: '001',
    mainTitle: 'Moment Essentiel -',
    mainColor: 'bg-background',
    mainTextColor: 'text-foreground',
    imageSrc: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2124&auto=format&fit=crop',
    imageAlt: 'Model in a green outfit',
    sideNumber: '-800-',
    bottomLeftTitle: 'BEAUTÉ SHOPPING',
    bottomLeftSubtitle: 'Les 4 collabs beauté',
    bottomLeftBg: 'bg-accent',
    bottomLeftText: 'text-accent-foreground',
    bottomMiddleImage: 'https://images.unsplash.com/photo-1619551131932-d59580459325?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Woman with a red rose',
    bottomMiddleBarColor: 'bg-primary',
    bottomMiddleBarText: 'Editorial Review',
    bottomMiddleBarTextColor: 'text-primary-foreground',
    quote: 'Je suis surtout passionnée par les textes, les mots.',
    rightBarNumber: '-0034-',
  },
  {
    id: 2,
    slideNumber: '002',
    mainTitle: 'Pensée Contemporaine',
    mainColor: 'bg-primary',
    mainTextColor: 'text-primary-foreground',
    imageSrc: 'https://images.unsplash.com/photo-1581338834612-2413644452a3?q=80&w=1964&auto=format&fit=crop',
    imageAlt: 'Model with elegant jewelry',
    sideNumber: '-600-',
    bottomLeftTitle: 'CULTURE MUSIQUE',
    bottomLeftSubtitle: 'Rencontre avec Vendredi sur',
    bottomLeftBg: 'bg-accent',
    bottomLeftText: 'text-accent-foreground',
    bottomMiddleImage: 'https://images.unsplash.com/photo-1590293291803-39d6d337a4a9?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Woman in a straw hat',
    bottomMiddleBarColor: 'bg-background',
    bottomMiddleBarText: 'Literary Supplement',
    bottomMiddleBarTextColor: 'text-foreground',
    quote: "J'essaye simplement de raconter ce que je ressens",
    rightBarNumber: '-0035-',
  },
];

// --- Animation Variants for Framer Motion ---
const slideVariants = {
  initial: { x: '100%', opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } },
  exit: { x: '-100%', opacity: 0, transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } },
};

// --- The Main Hero Component ---
export function Hero() {
  const [index, setIndex] = useState(0);

  // Effect to automatically switch slides every 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearTimeout(timer);
  }, [index]);

  const currentSlide = slidesData[index];

  return (
    <div className="relative h-[80vh] md:h-screen w-full overflow-hidden bg-accent">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0 grid grid-cols-12 grid-rows-6 h-full"
        >
          {/* Top Main Section */}
          <div className={`col-span-12 row-span-4 lg:col-span-8 ${currentSlide.mainColor} ${currentSlide.mainTextColor} p-8 md:p-12 flex flex-col justify-between`}>
            <div className="flex justify-between items-start">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none font-headline">
                {currentSlide.slideNumber}/<br />{currentSlide.mainTitle}
              </h1>
              <span className="writing-mode-vertical-rl transform rotate-180 font-semibold text-lg tracking-widest hidden md:block">
                {currentSlide.sideNumber}
              </span>
            </div>
             <div className="self-start">
                 <p className="text-lg md:text-xl max-w-xl">
                    Your bridge to French culture in the heart of Nigeria. Discover books, connect with a community, and explore a new world.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/shop">Start Exploring</Link>
                </Button>
            </div>
          </div>

          {/* Main Image */}
          <div className="hidden lg:block col-span-4 row-span-4 relative">
            <Image
              src={currentSlide.imageSrc}
              alt={currentSlide.imageAlt}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Bottom Left Box */}
          <div className={`${currentSlide.bottomLeftBg} ${currentSlide.bottomLeftText} col-span-12 md:col-span-6 lg:col-span-3 row-span-2 p-8 flex flex-col justify-between`}>
            <div>
              <p className="text-sm tracking-widest">{currentSlide.bottomLeftTitle}</p>
              <h2 className="text-4xl font-bold mt-2 font-headline">{currentSlide.bottomLeftSubtitle}</h2>
            </div>
            <p className="text-xs opacity-80 max-w-sm">
              In this edition, we explore the convergence of beauty and art through four unique brand collaborations.
            </p>
          </div>

          {/* Bottom Middle Box */}
          <div className="hidden md:block md:col-span-6 lg:col-span-3 row-span-2 bg-white">
             <div className="relative h-4/5 w-full">
                <Image 
                    src={currentSlide.bottomMiddleImage}
                    alt={currentSlide.bottomMiddleImageAlt}
                    fill
                    className="object-cover"
                />
             </div>
             <div className={`${currentSlide.bottomMiddleBarColor} ${currentSlide.bottomMiddleBarTextColor} h-1/5 flex items-center justify-center text-sm font-semibold tracking-wider`}>
                {currentSlide.bottomMiddleBarText}
             </div>
          </div>
          
          {/* Bottom Right Box (Quote) */}
          <div className="col-span-12 lg:col-span-5 row-span-2 bg-card p-8 flex flex-col justify-between items-start text-foreground">
             <div className="flex justify-between w-full text-xs font-mono">
                <div>
                    <span>instagram</span> / <span>facebook</span>
                </div>
                <div className="lg:hidden">
                    {currentSlide.rightBarNumber}
                </div>
             </div>
             <p className="text-2xl md:text-4xl font-bold my-auto font-headline">
                {currentSlide.quote}
             </p>
             <div className="flex justify-between w-full text-xs font-mono">
                 <div>
                    <span>twitter</span> / <span>linkedin</span>
                </div>
                <div>
                    <span>whatsapp</span>
                </div>
             </div>
          </div>

          {/* Far Right Vertical Bar */}
          <div className="hidden lg:flex col-span-1 row-span-6 bg-background items-center justify-between p-4 flex-col text-foreground">
            <span className="writing-mode-vertical-rl transform rotate-180 font-mono text-sm tracking-widest">
                contact@marche-fr.com
            </span>
             <span className="writing-mode-vertical-rl transform rotate-180 font-mono text-sm tracking-widest">
                {currentSlide.rightBarNumber}
            </span>
            <Button variant="ghost" size="icon" onClick={() => document.querySelector('#featured-books')?.scrollIntoView({ behavior: 'smooth' })}>
                <ArrowDown />
            </Button>
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
