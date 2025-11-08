
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const slidesData = [
  {
    id: 1,
    number: '01',
    year: '2025',
    title: 'VOYAGE',
    subtitle: 'A Literary Journey',
    theme: 'CULTURE',
    color: 'hsl(var(--primary))',
    buttonColor: 'hsl(var(--primary))',
    accentColor: 'hsl(var(--accent))',
    image: '/images/hero-1.jpg',
    quote: 'A book is a dream that you hold in your hands.',
    details: 'Discover the rich tapestry of Francophone literature and its vibrant connection to Nigerian culture.',
  },
  {
    id: 2,
    number: '02',
    year: '2025',
    title: 'ÉCRITURE',
    subtitle: 'The Art of Words',
    theme: 'LITERATURE',
    color: 'hsl(var(--secondary))',
    buttonColor: 'hsl(var(--destructive))',
    accentColor: 'hsl(var(--accent))',
    image: '/images/hero-2.jpg',
    quote: 'Words build bridges into unexplored worlds.',
    details: 'From classic novels to contemporary poetry, explore the power of storytelling that transcends borders.',
  },
  {
    id: 3,
    number: '03',
    year: '2025',
    title: 'CULTURE',
    subtitle: 'Beyond the Pages',
    theme: 'ABOUT US',
    color: 'hsl(var(--muted))',
    buttonColor: 'hsl(var(--accent))',
    accentColor: 'hsl(var(--primary))',
    image: '/images/hero-3.jpg',
    quote: 'Reading gives us someplace to go when we have to stay where we are.',
    details: 'Immerse yourself in the art, history, and ideas that shape the Francophone world.',
  },
];


export function Hero() {
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState(1);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const throttleRef = useRef(false);
  const touchStartRef = useRef<number | null>(null);

  const currentSlide = slidesData[index];

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePosition({ x: x * 20, y: y * 20 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Navigation function
  const navigate = (dir: number) => {
    if (throttleRef.current) return;
    
    throttleRef.current = true;
    setIsTransitioning(true);
    setDirection(dir);
    
    setTimeout(() => {
      if (dir > 0) {
        setIndex((prev) => (prev + 1) % slidesData.length);
      } else {
        setIndex((prev) => (prev - 1 + slidesData.length) % slidesData.length);
      }
      setIsTransitioning(false);
    }, 600);
    
    setTimeout(() => {
      throttleRef.current = false;
    }, 1400);
  };

  // Wheel navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 10) return;
      navigate(e.deltaY > 0 ? 1 : -1);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: true });
    }
    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  // Touch navigation
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current) return;
      const diff = touchStartRef.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        navigate(diff > 0 ? 1 : -1);
      }
      touchStartRef.current = null;
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigate(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') navigate(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  const textContainerStyles = "relative font-black tracking-tighter leading-[0.85] transition-all duration-700";
  const textBaseStyles = "transition-all duration-700";
  const textClippedStyles = "absolute top-0 left-0 text-primary-foreground w-full h-full";


  return (
    <div 
      ref={containerRef}
      className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-white"
      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
    >
      {/* Background gradient animation */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, ${currentSlide.color}, ${currentSlide.accentColor}, #ffffff)`,
        }}
      />

      {/* Grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
        }}
      />
      
      {/* Main content */}
      <div className="relative h-full w-full flex items-center justify-center">
        
        {/* Central content area */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          
          {/* Number indicator */}
          <div 
            className="absolute -top-20 left-0 text-foreground/20 font-bold tracking-tighter leading-none transition-all duration-700"
            style={{
              fontSize: 'clamp(120px, 20vw, 280px)',
              fontWeight: 900,
              transform: isTransitioning ? `translateY(${direction * 100}px)` : 'translateY(0)',
              opacity: isTransitioning ? 0 : 1,
            }}
          >
            {currentSlide.number}
          </div>

          {/* Main title */}
            <div className={cn(textContainerStyles, "mb-8 md:mb-12 overflow-hidden")}
                 style={{ fontSize: 'clamp(60px, 12vw, 180px)' }}>
                <h1 className={textBaseStyles}
                    style={{
                      transform: isTransitioning ? `translateY(${direction * 100}%)` : 'translateY(0)',
                      opacity: isTransitioning ? 0 : 1,
                    }}>
                    {currentSlide.title}
                </h1>
                <h1 className={textClippedStyles}
                     style={{
                      transform: isTransitioning ? `translateY(${direction * 100}%)` : 'translateY(0)',
                      opacity: isTransitioning ? 0 : 1,
                      clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
                     }}>
                    {currentSlide.title}
                </h1>
            </div>


          {/* Subtitle and theme */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-12 overflow-hidden">
             <div className={cn(textContainerStyles, "text-2xl md:text-4xl text-foreground/90 font-light tracking-tight")}
                 style={{
                   transitionDelay: '100ms',
                   fontSize: '', 
                 }}>
                <p className={textBaseStyles}
                    style={{
                      transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                      opacity: isTransitioning ? 0 : 1,
                    }}>
                    {currentSlide.subtitle}
                </p>
                <p className={textClippedStyles}
                     style={{
                      transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                      opacity: isTransitioning ? 0 : 1,
                      clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
                     }}>
                    {currentSlide.subtitle}
                </p>
            </div>
            <div
              className="transition-all duration-700 delay-150"
              style={{
                transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              {currentSlide.id === 3 ? (
                <Link href="/about">
                  <span 
                    className="inline-block px-6 py-2 text-sm font-bold tracking-widest bg-primary text-primary-foreground cursor-pointer transition-opacity hover:opacity-90"
                  >
                    {currentSlide.theme}
                  </span>
                </Link>
              ) : (
                <span 
                  className="inline-block px-6 py-2 text-sm font-bold tracking-widest bg-primary text-primary-foreground"
                >
                  {currentSlide.theme}
                </span>
              )}
            </div>
          </div>

          {/* Quote */}
          <div className={cn(textContainerStyles, "max-w-3xl mb-16 text-xl md:text-2xl text-foreground/70 font-light leading-relaxed italic")}
               style={{
                  transitionDelay: '200ms',
                  fontSize: '',
                }}>
              <p className={textBaseStyles} style={{
                  transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                  opacity: isTransitioning ? 0 : 1,
              }}>
                  "{currentSlide.quote}"
              </p>
              <p className={textClippedStyles} style={{
                  transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                  opacity: isTransitioning ? 0 : 1,
                  clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
              }}>
                  "{currentSlide.quote}"
              </p>
          </div>


          {/* Details */}
          <div className={cn(textContainerStyles, "max-w-2xl text-sm md:text-base text-foreground/50 leading-relaxed")}
               style={{
                  transitionDelay: '300ms',
                  fontSize: '',
                }}>
              <p className={textBaseStyles} style={{
                  transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                  opacity: isTransitioning ? 0 : 1,
              }}>
                  {currentSlide.details}
              </p>
               <p className={textClippedStyles} style={{
                  transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                  opacity: isTransitioning ? 0 : 1,
                  clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
              }}>
                  {currentSlide.details}
              </p>
          </div>
        </div>

        {/* Hero image with parallax */}
        <div
          className="absolute right-0 top-0 w-full md:w-1/2 h-full overflow-hidden z-0"
          style={{
            clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        >
          <div
            className="absolute inset-0 transition-all duration-1000"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(${isTransitioning ? 1.1 : 1.05})`,
              opacity: isTransitioning ? 0.3 : 1,
            }}
          >
              <Image
                src={currentSlide.image}
                alt={currentSlide.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-full object-cover"
                priority={currentSlide.id === 1}
                style={{
                  filter: 'grayscale(0.3) contrast(1.1)',
                }}
              />
            <div 
              className="absolute inset-0 mix-blend-multiply transition-opacity duration-1000 bg-primary"
              style={{ 
                opacity: 0.4,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/70 from-20% to-transparent" />
          </div>
        </div>

      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-10 left-10 z-50 flex gap-3">
        {slidesData.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => {
              if (i !== index) {
                navigate(i > index ? 1 : -1);
              }
            }}
            className="group relative"
          >
            <Circle
              size={12}
              className="transition-all duration-300 text-foreground"
              fill={i === index ? 'hsl(var(--primary))' : 'transparent'}
              stroke={i === index ? 'hsl(var(--primary))' : 'hsl(var(--foreground) / 0.3)'}
              strokeWidth={2}
            />
          </button>
        ))}
      </div>

       {/* Next button */}
        <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate(1)} 
            className="absolute z-20 right-4 top-1/2 -translate-y-1/2 rounded-full text-foreground bg-background/50 hover:bg-background/80 backdrop-blur-sm h-10 w-10">
            <ArrowRight className="h-5 w-5"/>
            <span className="sr-only">Next Slide</span>
        </Button>
        
        {/* Bottom Right Year */}
        <div className="absolute bottom-10 right-10 z-20">
          <div className="text-right">
            <div 
              className="text-6xl md:text-8xl font-black text-foreground/10 leading-none mb-2 transition-all duration-700"
              style={{
                transform: isTransitioning ? `translateY(${direction * 20}px)` : 'translateY(0)',
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              {currentSlide.year}
            </div>
            {/* Scroll text (Hidden on mobile) */}
            <div className="hidden md:block text-xs text-foreground/40 tracking-widest">SCROLL TO EXPLORE</div>
          </div>
        </div>


      {/* Animated color accent */}
      <div 
        className="absolute top-1/2 left-0 w-2 h-32 -translate-y-1/2 transition-all duration-700 bg-accent"
        style={{
          transform: `translateY(-50%) scaleY(${isTransitioning ? 0 : 1})`,
        }}
      />

    </div>
  );
}

