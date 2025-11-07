'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Circle } from 'lucide-react';
import Image from 'next/image';

const slidesData = [
  {
    id: 1,
    number: '01',
    year: '2025',
    title: 'RENAISSANCE',
    subtitle: 'The Art of Modern Living',
    theme: 'CULTURE',
    color: '#FF6B35',
    accentColor: '#FFA400',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2400&auto=format&fit=crop',
    quote: 'Where creativity meets consciousness, beauty is born.',
    details: 'Exploring the intersection of contemporary art, sustainable fashion, and digital expression.',
  },
  {
    id: 2,
    number: '02',
    year: '2025',
    title: 'KINETIC',
    subtitle: 'Motion in Stillness',
    theme: 'DESIGN',
    color: '#4ECDC4',
    accentColor: '#556270',
    image: 'https://images.unsplash.com/photo-1581338834612-2413644452a3?q=80&w=2400&auto=format&fit=crop',
    quote: 'Every moment captured is a universe frozen in time.',
    details: 'A journey through minimalist architecture, kinetic sculpture, and the poetry of space.',
  },
  {
    id: 3,
    number: '03',
    year: '2025',
    title: 'ETHEREAL',
    subtitle: 'Beyond the Surface',
    theme: 'FASHION',
    color: '#95E1D3',
    accentColor: '#F38181',
    image: 'https://images.unsplash.com/photo-1619551131932-d59580459325?q=80&w=2400&auto=format&fit=crop',
    quote: 'Fashion is the armor to survive everyday reality.',
    details: 'Deconstructing haute couture, streetwear evolution, and the future of textile innovation.',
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

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [navigate]);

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
  }, [navigate]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigate(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') navigate(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <div 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
    >
      {/* Background gradient animation */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, ${currentSlide.color}, ${currentSlide.accentColor}, #000000)`,
        }}
      />

      {/* Grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
        }}
      />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <div 
            className="text-3xl md:text-4xl font-bold tracking-tighter text-white"
            style={{ 
              fontWeight: 900,
              letterSpacing: '-0.05em',
            }}
          >
            BERUIT
          </div>
          
          <div className="flex items-center gap-8">
            <button className="text-white/60 hover:text-white transition-colors duration-300">
              <Search size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="relative h-full w-full flex items-center justify-center">
        
        {/* Central content area */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          
          {/* Number indicator */}
          <div 
            className="absolute -top-20 left-0 text-white/20 font-bold tracking-tighter leading-none transition-all duration-700"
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
          <div className="mb-8 md:mb-12 overflow-hidden">
            <h1 
              className="text-white font-black tracking-tighter leading-[0.85] transition-all duration-700"
              style={{
                fontSize: 'clamp(60px, 12vw, 180px)',
                fontWeight: 900,
                transform: isTransitioning ? `translateY(${direction * 100}%)` : 'translateY(0)',
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              {currentSlide.title}
            </h1>
          </div>

          {/* Subtitle and theme */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-12 overflow-hidden">
            <div
              className="transition-all duration-700 delay-100"
              style={{
                transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              <p className="text-2xl md:text-4xl text-white/90 font-light tracking-tight">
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
              <span 
                className="inline-block px-6 py-2 text-sm font-bold tracking-widest"
                style={{
                  backgroundColor: currentSlide.color,
                  color: '#000',
                }}
              >
                {currentSlide.theme}
              </span>
            </div>
          </div>

          {/* Quote */}
          <div className="max-w-3xl mb-16 overflow-hidden">
            <p 
              className="text-xl md:text-2xl text-white/70 font-light leading-relaxed italic transition-all duration-700 delay-200"
              style={{
                transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              "{currentSlide.quote}"
            </p>
          </div>

          {/* Details */}
          <div className="max-w-2xl overflow-hidden">
            <p 
              className="text-sm md:text-base text-white/50 leading-relaxed transition-all duration-700 delay-300"
              style={{
                transform: isTransitioning ? `translateY(${direction * 50}px)` : 'translateY(0)',
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              {currentSlide.details}
            </p>
          </div>

        </div>

        {/* Hero image with parallax */}
        <div 
          className="absolute right-0 top-0 w-full md:w-1/2 h-full overflow-hidden"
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
              width={2400}
              height={2400}
              className="w-full h-full object-cover"
              style={{
                filter: 'grayscale(0.3) contrast(1.1)',
              }}
            />
            <div 
              className="absolute inset-0 mix-blend-multiply transition-opacity duration-1000"
              style={{ 
                backgroundColor: currentSlide.color,
                opacity: 0.4,
              }}
            />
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
                setDirection(i > index ? 1 : -1);
                navigate(i > index ? 1 : -1);
              }
            }}
            className="group relative"
          >
            <Circle
              size={12}
              className="transition-all duration-300"
              fill={i === index ? currentSlide.color : 'transparent'}
              stroke={i === index ? currentSlide.color : 'rgba(255,255,255,0.3)'}
              strokeWidth={2}
            />
          </button>
        ))}
      </div>

      {/* Year and scroll indicator */}
      <div className="absolute bottom-10 right-10 z-50 text-right">
        <div 
          className="text-6xl md:text-8xl font-black text-white/10 leading-none mb-2 transition-all duration-700"
          style={{
            transform: isTransitioning ? `translateY(${direction * 20}px)` : 'translateY(0)',
            opacity: isTransitioning ? 0 : 1,
          }}
        >
          {currentSlide.year}
        </div>
        <div className="text-xs text-white/40 tracking-widest">SCROLL TO EXPLORE</div>
      </div>

      {/* Animated color accent */}
      <div 
        className="absolute top-1/2 left-0 w-2 h-32 -translate-y-1/2 transition-all duration-700"
        style={{
          backgroundColor: currentSlide.accentColor,
          transform: `translateY(-50%) scaleY(${isTransitioning ? 0 : 1})`,
        }}
      />

    </div>
  );
}
