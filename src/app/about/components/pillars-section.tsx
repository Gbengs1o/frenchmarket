"use client";

import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { BookText, PenTool, Users, type LucideIcon } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';


const pillars = [
    { icon: BookText, title: "Expert Curation", description: "Every item is hand-picked by a language expert, ensuring authenticity, quality, and cultural relevance." },
    { icon: PenTool, title: "Aesthetic Passion", description: "As designers and artists, we believe in the beauty of the book, from its cover to its content." },
    { icon: Users, title: "Community Focus", description: "We are building a vibrant hub for learners, readers, and anyone curious about Francophone culture." },
];

const PillarCard = ({ pillar, index }: { pillar: { icon: LucideIcon, title: string, description: string }, index: number }) => {
    const isMobile = useIsMobile();
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current || isMobile) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const pillarVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.2,
                duration: 0.6,
                ease: "easeOut"
            }
        })
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: 'preserve-3d',
            }}
            key={index}
            className="relative text-center p-8 rounded-xl bg-card border flex flex-col items-center"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={pillarVariants}
        >
             <div style={{ transform: 'translateZ(50px)', transformStyle: 'preserve-3d' }} className="flex flex-col items-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-background border shadow-sm mb-6">
                   <pillar.icon className="h-8 w-8 text-primary" />
               </div>
               <h3 className="font-headline text-2xl font-bold">{pillar.title}</h3>
               <p className="mt-2 text-muted-foreground">{pillar.description}</p>
            </div>
             <motion.div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: useTransform(
                        mouseYSpring,
                        [-0.5, 0.5],
                        ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0)']
                    ),
                    borderRadius: '0.75rem',
                    pointerEvents: 'none'
                }}
             />
        </motion.div>
    )
}

export const PillarsSection = () => {
    return (
        <section className="bg-muted/30 py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                     <h2 className="font-headline text-4xl md:text-5xl font-bold">More Than a Bookstore</h2>
                     <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Three pillars define the FrenchMarket experience, guiding our curation and community engagement.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12" style={{ perspective: '1000px' }}>
                    {pillars.map((pillar, index) => (
                        <PillarCard key={index} pillar={pillar} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
