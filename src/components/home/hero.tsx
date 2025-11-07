'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Search } from 'lucide-react';
import { FrenchMarketLogo } from '../icons/french-market-logo';

const slidesData = [
  {
    id: 1,
    slideNumber: '01',
    mainTitle: 'Explorez La Culture',
    mainColor: 'bg-background',
    imageSrc: 'https://images.unsplash.com/photo-1502602898657-3e91760c0341?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Streets of Paris',
    sideNumber: '-01-',
    bottomLeftTitle: 'NOUVEAUTÉS',
    bottomLeftSubtitle: 'Classiques et Modernes',
    bottomLeftBg: 'bg-accent',
    bottomLeftText: 'text-accent-foreground',
    bottomMiddleImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Stack of books',
    bottomMiddleBarColor: 'bg-primary',
    bottomMiddleBarTextColor: 'text-primary-foreground',
    bottomMiddleBarText: 'Critique Littéraire',
    quote: 'Un livre est un rêve que vous tenez dans votre main.',
    rightBarNumber: '-001-',
  },
  {
    id: 2,
    slideNumber: '02',
    mainTitle: 'Connecter les Mondes',
    mainColor: 'bg-primary',
    imageSrc: 'https://images.unsplash.com/photo-1522075782449-e87a36220755?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'People reading together',
    sideNumber: '-02-',
    bottomLeftTitle: 'NOTRE BLOG',
    bottomLeftSubtitle: 'Ponts Culturels',
    bottomLeftBg: 'bg-accent',
    bottomLeftText: 'text-accent-foreground',
    bottomMiddleImage: 'https://images.unsplash.com/photo-1518365269924-58e92534674a?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Lagos, Nigeria skyline',
    bottomMiddleBarColor: 'bg-secondary',
    bottomMiddleBarTextColor: 'text-secondary-foreground',
    bottomMiddleBarText: 'Discussion Culturelle',
    quote: 'La lecture est une conversation avec les hommes les plus honnêtes.',
    rightBarNumber: '-002-',
  },
];

const slideVariants = {
  initial: { x: '100%', opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } },
  exit: { x: '-100%', opacity: 0, transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } },
};

const Header = () => (
  <header className="absolute top-0 left-0 right-0 z-20 p-6 md:p-8">
    <div className="mx-auto flex items-center justify-between text-foreground">
      <Link href="/" className="flex items-center gap-2 font-semibold">
        <FrenchMarketLogo className="h-8" />
        <span className="font-headline text-xl">FrenchMarket</span>
      </Link>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        <Link href="/blog" className="hover:text-primary">Blog</Link>
        <Link href="/about" className="hover:text-primary">About</Link>
        <Link href="/contact" className="hover:text-primary">Contact</Link>
      </nav>
      <div className="flex items-center gap-4 text-sm font-medium tracking-wide">
        <button className="p-2 rounded-full hover:bg-muted">
            <Search size={20} />
        </button>
      </div>
    </div>
  </header>
);

export function BeruitHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
    }, 7000); 
    return () => clearTimeout(timer);
  }, [index]);

  const currentSlide = slidesData[index];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-accent">
      <Header />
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
          <div className={`${currentSlide.mainColor} text-foreground col-span-12 row-span-4 lg:col-span-8 p-8 md:p-12 flex flex-col justify-between`}>
            <div className="flex justify-between items-start">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none font-headline">
                {currentSlide.slideNumber}/<br />{currentSlide.mainTitle}
              </h1>
              <span className="writing-mode-vertical-rl transform rotate-180 font-semibold text-lg tracking-widest hidden md:block">
                {currentSlide.sideNumber}
              </span>
            </div>
            <div className="hidden md:grid grid-cols-4 gap-4 text-xs text-muted-foreground">
              {[...Array(4)].map((_, i) => (
                <div key={i}>
                  <p className="font-bold">Auteur: Victor Hugo</p>
                  <p>Genre: Classique</p>
                  <p>Langue: Français</p>
                </div>
              ))}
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
            <p className="text-xs text-accent-foreground/80 max-w-sm">
              Découvrez les dernières nouveautés de la littérature francophone et les trésors intemporels.
            </p>
          </div>

          {/* Bottom Middle Box */}
          <div className="hidden md:block md:col-span-6 lg:col-span-3 row-span-2 bg-card">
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
          <div className="col-span-12 lg:col-span-5 row-span-2 bg-card text-card-foreground p-8 flex flex-col justify-between items-start">
             <div className="flex justify-between w-full text-xs font-mono text-muted-foreground">
                <div>
                    <span>instagram</span> / <span>facebook</span> / <span>x</span>
                </div>
                <div className="lg:hidden">
                    {currentSlide.rightBarNumber}
                </div>
             </div>
             <p className="text-3xl font-bold my-auto font-headline">
                "{currentSlide.quote}"
             </p>
             <div className="flex justify-between w-full text-xs font-mono text-muted-foreground">
                 <div>
                    <span>Nigeria</span>
                </div>
                <div>
                    <span>France</span>
                </div>
             </div>
          </div>

          {/* Far Right Vertical Bar */}
          <div className="hidden lg:flex col-span-1 row-span-6 bg-secondary items-center justify-between p-4 flex-col text-secondary-foreground">
            <span className="writing-mode-vertical-rl transform rotate-180 font-mono text-sm tracking-widest">
                support@marche-fr.com
            </span>
             <span className="writing-mode-vertical-rl transform rotate-180 font-mono text-sm tracking-widest">
                {currentSlide.rightBarNumber}
            </span>
            <ArrowDown />
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
