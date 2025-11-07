'use client';

import { useState, useEffect } from 'react';
import { ArrowDown, Search } from 'lucide-react';

// --- Data for our two slides, meticulously matching the video ---
const slidesData = [
  {
    id: 1,
    shortNumber: '008',
    longNumber: '0034',
    mainTitle: 'Moment Essentiel -',
    mainColor: 'bg-background', // Was 'bg-brand-yellow'
    textColor: 'text-foreground', // Added for consistency
    imageSrc: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2124&auto=format&fit=crop',
    imageAlt: 'Model in a green outfit',
    sideNumber: '-800-',
    bottomLeftTitle: 'BEAUTÉ SHOPPING',
    bottomLeftSubtitle: 'Les 4 collabs beauté',
    bottomLeftBg: 'bg-accent', // Was 'bg-brand-dark'
    bottomLeftText: 'text-accent-foreground', // Was 'text-white'
    bottomMiddleImage: 'https://images.unsplash.com/photo-1619551131932-d59580459325?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Woman with a red rose',
    bottomMiddleBarColor: 'bg-primary', // Was 'bg-brand-red'
    bottomMiddleBarText: 'Editorial Review',
    quote: 'Je suis surtout passionnée par les textes, les mots.',
    rightBarNumber: '-0034-',
  },
  {
    id: 2,
    shortNumber: '009',
    longNumber: '0035',
    mainTitle: 'Pensée Contemporaine',
    mainColor: 'bg-primary', // Was 'bg-brand-red'
    textColor: 'text-primary-foreground', // Added for consistency
    imageSrc: 'https://images.unsplash.com/photo-1581338834612-2413644452a3?q=80&w=1964&auto=format&fit=crop',
    imageAlt: 'Model with elegant jewelry',
    sideNumber: '-600-',
    bottomLeftTitle: 'CULTURE MUSIQUE',
    bottomLeftSubtitle: 'Rencontre avec Vendredi sur',
    bottomLeftBg: 'bg-accent', // Was 'bg-brand-dark'
    bottomLeftText: 'text-accent-foreground', // Was 'text-white'
    bottomMiddleImage: 'https://images.unsplash.com/photo-1590293291803-39d6d337a4a9?q=80&w=1974&auto=format&fit=crop',
    bottomMiddleImageAlt: 'Woman in a straw hat',
    bottomMiddleBarColor: 'bg-background', // Was 'bg-brand-yellow'
    bottomMiddleBarText: 'Literary Supplement',
    quote: "J'essaye simplement de raconter ce que je ressens",
    rightBarNumber: '-0035-',
  },
];


// --- Reusable Header Component ---
const Header = ({ textColor = 'text-foreground' }) => (
    <header className={`absolute top-0 left-0 right-0 z-20 p-6 md:p-8 ${textColor}`}>
      <div className="mx-auto flex items-center justify-between text-inherit">
        <a href="/" className="text-2xl md:text-3xl font-bold tracking-wider">BERUIT</a>
        <button className="hover:opacity-70 transition-opacity">
          <Search size={22} strokeWidth={1.5} />
        </button>
      </div>
    </header>
);

// --- Individual Slide Component (for layout accuracy) ---
const Slide = ({ slide }) => {
    const textColor = slide.textColor || 'text-foreground';
    return (
        <div className="absolute inset-0 w-full h-full">
            {/* Full-page grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 grid-rows-6 h-full w-full">
                <Header textColor={textColor}/>
                
                {/* Top Main Section - Yellow/Red block with main title */}
                <div className={`lg:col-span-8 row-span-4 ${slide.mainColor} p-8 md:p-12 lg:p-16 flex flex-col justify-between relative`}>
                    <div className={`flex justify-between items-start ${textColor}`}>
                        <h1 className="font-headline text-6xl md:text-7xl lg:text-9xl font-black leading-[0.9] tracking-tight">
                            {slide.shortNumber}/<br />{slide.mainTitle}
                        </h1>
                        <span className="hidden lg:block writing-mode-vertical-rl transform rotate-180 font-bold text-xl tracking-[0.3em] opacity-80">
                            {slide.sideNumber}
                        </span>
                    </div>
                    
                    {/* Credits grid at bottom */}
                    <div className={`hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-xs ${textColor} opacity-60 mt-auto`}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="space-y-1">
                                <p className="font-bold tracking-wide">Creatives Ron Asad</p>
                                <p className="tracking-wide">Talent Te Matthew</p>
                                <p className="tracking-wide">Castings Cellings</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Hero Image - Top Right */}
                <div className="hidden lg:block lg:col-span-4 row-span-4 relative overflow-hidden">
                    <img 
                        src={slide.imageSrc} 
                        alt={slide.imageAlt} 
                        className="absolute inset-0 w-full h-full object-cover" 
                    />
                </div>

                {/* Bottom Left - Dark block with editorial info */}
                <div className={`lg:col-span-3 row-span-2 ${slide.bottomLeftBg} ${slide.bottomLeftText} p-8 lg:p-10 flex flex-col justify-between relative`}>
                    <div className="absolute top-6 right-6 font-mono text-xs tracking-[0.2em] opacity-60">
                        -{slide.longNumber}-
                    </div>
                    <div>
                        <p className="text-xs tracking-[0.3em] font-semibold mb-3 opacity-80">
                            {slide.bottomLeftTitle}
                        </p>
                        <h2 className="font-headline text-3xl lg:text-4xl font-bold leading-tight">
                            {slide.bottomLeftSubtitle}
                        </h2>
                    </div>
                    <p className="text-xs leading-relaxed opacity-70 max-w-xs mt-6">
                        In this edition, we explore the convergence of beauty and art through four unique brand collaborations that redefine modern aesthetics.
                    </p>
                </div>

                {/* Bottom Middle - Image with colored bar */}
                <div className="hidden md:grid grid-cols-5 lg:col-span-3 row-span-2">
                    <div className="col-span-1 bg-accent text-accent-foreground flex items-center justify-center font-mono text-sm tracking-[0.2em] font-bold">
                        {slide.shortNumber}
                    </div>
                    <div className="col-span-4 bg-white flex flex-col">
                        <div className="relative flex-1 overflow-hidden">
                            <img 
                                src={slide.bottomMiddleImage} 
                                alt={slide.bottomMiddleImageAlt} 
                                className="absolute inset-0 w-full h-full object-cover" 
                            />
                        </div>
                        <div className={`${slide.bottomMiddleBarColor} h-16 flex items-center justify-center text-sm font-bold tracking-wider`}>
                            {slide.bottomMiddleBarText}
                        </div>
                    </div>
                </div>
                
                {/* Bottom Right - Quote block */}
                <div className="lg:col-span-5 row-span-2 bg-card p-8 lg:p-12 flex flex-col justify-between relative text-card-foreground">
                    <div className="absolute top-6 right-6 font-mono text-xs tracking-[0.2em] opacity-40 hidden lg:block">
                        -{slide.longNumber}-
                    </div>
                    
                    <div className="flex justify-between w-full text-[10px] font-mono tracking-wider opacity-40 mb-4">
                        <div className="space-x-2">
                            <span>instagram</span>
                            <span>/</span>
                            <span>facebook</span>
                            <span>/</span>
                            <span>vk</span>
                        </div>
                    </div>
                    
                    <p className="font-headline text-3xl lg:text-5xl font-bold leading-tight my-auto max-w-2xl">
                        {slide.quote}
                    </p>
                    
                    <div className="flex justify-between w-full text-[10px] font-mono tracking-wider opacity-40 mt-4">
                        <div className="space-x-2">
                            <span>instagram</span>
                            <span>/</span>
                            <span>facebook</span>
                            <span>/</span>
                            <span>vk</span>
                        </div>
                        <span>whatsapp</span>
                    </div>
                </div>

                {/* Far Right Vertical Bar */}
                <div className={`hidden lg:flex lg:col-span-1 row-span-6 ${slide.mainColor} items-center justify-between p-6 flex-col ${textColor}`}>
                    <span className="font-mono text-xs tracking-[0.3em] writing-mode-vertical-rl transform rotate-180">
                        contact@beruit.io
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] opacity-60 writing-mode-vertical-rl transform rotate-180">
                        -{slide.longNumber}-
                    </span>
                    <ArrowDown size={20} strokeWidth={2} className="opacity-60" />
                </div>
            </div>
        </div>
    );
};

// --- The Main Hero Component (Controller) ---
export function BeruitHero() {
  const [index, setIndex] = useState(0);
  const [scrollThrottle, setScrollThrottle] = useState(false);
  const [slideStyle, setSlideStyle] = useState({});

  useEffect(() => {
    const handleScroll = (e) => {
      // Only respond to significant vertical scrolling
      if (Math.abs(e.deltaY) < 20 || scrollThrottle) return;
      
      // Throttle scroll events to prevent multiple triggers
      setScrollThrottle(true);
      setTimeout(() => setScrollThrottle(false), 1200);

      // Scroll down = next slide, scroll up = previous slide
      if (e.deltaY > 0) {
        setIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
      } else {
        setIndex((prevIndex) => (prevIndex - 1 + slidesData.length) % slidesData.length);
      }
    };

    window.addEventListener('wheel', handleScroll, { passive: true });
    return () => window.removeEventListener('wheel', handleScroll);
  }, [scrollThrottle]);

  // Update slide position based on index
  useEffect(() => {
    setSlideStyle({
      transform: `translateX(-${index * 100}%)`,
      transition: 'transform 1.2s cubic-bezier(0.65, 0, 0.35, 1)',
    });
  }, [index]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      {/* Container for all slides */}
      <div className="relative h-full w-full">
        <div 
          className="flex h-full w-full" 
          style={{
            width: `${slidesData.length * 100}%`,
            ...slideStyle
          }}
        >
          {slidesData.map((slide) => (
            <div key={slide.id} className="relative flex-shrink-0" style={{ width: `${100 / slidesData.length}%` }}>
              <Slide slide={slide} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-xs tracking-widest opacity-50 text-foreground">
        <span>SCROLL</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </div>
  );
}
