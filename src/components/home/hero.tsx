// components/beruit-hero-accurate.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Search } from 'lucide-react';

// --- Data for our two slides, meticulously matching the video ---
const slidesData = [
  {
    id: 1,
    shortNumber: '008',
    longNumber: '0034',
    mainTitle: 'Moment Essentiel -',
    mainColor: 'bg-brand-yellow',
    imageSrc: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2124&auto=format&fit=crop',
    imageAlt: 'Model in a green outfit',
    sideNumber: '-800-',
    bottomLeftTitle: 'BEAUTÉ SHOPPING',
    bottomLeftSubtitle: 'Les 4 collabs beauté',
    bottomMiddleImage: 'https://images.unsplash.com/photo-1619551131932-d59580459325?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Woman with a red rose',
    bottomMiddleBarColor: 'bg-brand-red',
    bottomMiddleBarText: 'Editorial Review',
    quote: 'Je suis surtout passionnée par les textes, les mots.',
  },
  {
    id: 2,
    shortNumber: '009',
    longNumber: '0035',
    mainTitle: 'Pensée Contemporaine',
    mainColor: 'bg-brand-red',
    textColor: 'text-white',
    imageSrc: 'https://images.unsplash.com/photo-1581338834612-2413644452a3?q=80&w=1964&auto=format&fit=crop',
    imageAlt: 'Model with elegant jewelry',
    sideNumber: '-600-',
    bottomLeftTitle: 'CULTURE MUSIQUE',
    bottomLeftSubtitle: 'Rencontre avec Vendredi sur',
    bottomMiddleImage: 'https://images.unsplash.com/photo-1590293291803-39d6d337a4a9?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Woman in a straw hat',
    bottomMiddleBarColor: 'bg-brand-yellow',
    bottomMiddleBarText: 'Literary Supplement',
    quote: "J'essaye simplement de raconter ce que je ressens",
  },
];

// --- Animation Variants for the full-page slide ---
const slideVariants = {
  initial: { x: '100%', opacity: 1 }, // Start off-screen to the right
  animate: { x: 0, opacity: 1, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } },
  exit: { x: '-100%', opacity: 1, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }, // Exit off-screen to the left
};


// --- Reusable Header Component ---
const Header = ({ textColor = 'text-black' }: { textColor?: string }) => (
    <header className={`absolute top-0 left-0 right-0 z-20 p-6 md:p-8 ${textColor}`}>
      <div className="mx-auto flex items-center justify-between text-inherit">
        <Link href="/" className="text-2xl font-bold tracking-wider">BERUIT</Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="#" className="hover:underline">News</Link>
          <Link href="#" className="hover:underline">Architecture</Link>
          <Link href="#" className="hover:underline">Design</Link>
          <Link href="#" className="hover:underline">Art</Link>
          <Link href="#" className="hover:underline">Interiors</Link>
        </nav>
        <div className="flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="#" className="hidden md:block hover:underline">About</Link>
          <Link href="#" className="hidden md:block hover:underline">Contact</Link>
          <Search size={20} />
        </div>
      </div>
    </header>
);

// --- Individual Slide Component (for layout accuracy) ---
const Slide = ({ slide }: { slide: typeof slidesData[0] }) => {
    const textColor = slide.textColor || 'text-black';
    return (
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 h-full w-full">
            <Header textColor={textColor}/>
            {/* Top Main Section */}
            <div className={`col-span-12 row-span-4 lg:col-span-8 ${slide.mainColor} p-8 md:p-12 flex flex-col justify-between`}>
                <div className={`flex justify-between items-start ${textColor}`}>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none">
                        {slide.shortNumber}/<br />{slide.mainTitle}
                    </h1>
                    <span className="writing-mode-vertical-rl transform rotate-180 font-semibold text-lg tracking-widest hidden md:block">
                        {slide.sideNumber}
                    </span>
                </div>
                <div className={`hidden md:grid grid-cols-4 gap-4 text-xs opacity-70 ${textColor}`}>
                    {[...Array(4)].map((_, i) => (
                        <div key={i}>
                            <p className="font-bold">Creatives Ron Asad</p>
                            <p>Talent Te Matthew</p>
                            <p>Castings Cellings</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Image */}
            <div className="hidden lg:block col-span-4 row-span-4 relative">
                <Image src={slide.imageSrc} alt={slide.imageAlt} fill className="object-cover" priority />
            </div>

            {/* Bottom Left Box */}
            <div className="bg-brand-dark text-white col-span-12 md:col-span-6 lg:col-span-3 row-span-2 p-8 flex flex-col justify-between relative">
                 <div className="absolute top-4 right-4 font-mono text-sm tracking-widest">-{slide.longNumber}-</div>
                <div>
                    <p className="text-sm tracking-widest">{slide.bottomLeftTitle}</p>
                    <h2 className="text-4xl font-bold mt-2">{slide.bottomLeftSubtitle}</h2>
                </div>
                <p className="text-xs text-white/60 max-w-sm">
                    In this edition, we explore the convergence of beauty and art through four unique brand collaborations that redefine modern aesthetics.
                </p>
            </div>

            {/* Bottom Middle Box (Image + Bar) */}
            <div className="hidden md:grid grid-cols-5 col-span-6 lg:col-span-3 row-span-2">
                <div className="col-span-1 bg-brand-dark text-white flex items-center justify-center font-mono tracking-widest">
                    {slide.shortNumber}
                </div>
                <div className="col-span-4 bg-white">
                    <div className="relative h-4/5 w-full">
                        <Image src={slide.bottomMiddleImage} alt={slide.bottomMiddleImageAlt} fill className="object-cover" />
                    </div>
                    <div className={`${slide.bottomMiddleBarColor} h-1/5 flex items-center justify-center text-sm font-semibold tracking-wider`}>
                        {slide.bottomMiddleBarText}
                    </div>
                </div>
            </div>
            
            {/* Bottom Right Box (Quote) */}
            <div className="col-span-12 lg:col-span-5 row-span-2 bg-white p-8 flex flex-col justify-between items-start relative">
                <div className="absolute top-4 right-4 font-mono text-sm tracking-widest hidden lg:block">-{slide.longNumber}-</div>
                <div className="flex justify-between w-full text-xs font-mono">
                    <div><span>instagram</span> / <span>facebook</span> / <span>vk</span></div>
                </div>
                <p className="text-4xl font-bold my-auto">{slide.quote}</p>
                <div className="flex justify-between w-full text-xs font-mono">
                    <div><span>instagram</span> / <span>facebook</span> / <span>vk</span></div>
                    <div><span>whatsapp</span></div>
                </div>
            </div>

            {/* Far Right Vertical Bar */}
            <div className={`hidden lg:flex col-span-1 row-span-6 ${slide.mainColor === 'bg-brand-yellow' ? 'bg-brand-yellow' : 'bg-brand-red'} items-center justify-between p-4 flex-col text-black`}>
                <span className="writing-mode-vertical-rl transform rotate-180 font-mono text-sm tracking-widest">contact@beruit.io</span>
                <span className="writing-mode-vertical-rl transform rotate-180 font-mono text-sm tracking-widest">-{slide.longNumber}-</span>
                <ArrowDown />
            </div>
        </div>
    );
};


// --- The Main Hero Component (Controller) ---
export function BeruitHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
    }, 6000); // Increased time to appreciate the design
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-brand-light-gray">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={index}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Slide slide={slidesData[index]} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}