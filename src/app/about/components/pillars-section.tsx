"use client";

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { BookText, PenTool, Users } from 'lucide-react';

export const PillarsSection = () => {
    const pillars = [
        { icon: BookText, title: "Expert Curation", description: "Every item is hand-picked by a language expert, ensuring authenticity, quality, and cultural relevance." },
        { icon: PenTool, title: "Aesthetic Passion", description: "As designers and artists, we believe in the beauty of the book, from its cover to its content." },
        { icon: Users, title: "Community Focus", description: "We are building a vibrant hub for learners, readers, and anyone curious about Francophone culture." },
    ];
    
    const targetRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({ 
        target: targetRef,
        offset: ['start start', 'end end'] 
    });

    // Map scroll progress to each pillar's visibility
    const opacityPillar1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const opacityPillar2 = useTransform(scrollYProgress, [0.3, 0.5, 0.6], [0, 1, 0]);
    const opacityPillar3 = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);
    const opacities = [opacityPillar1, opacityPillar2, opacityPillar3];

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-background">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4">
                <div className="mb-12">
                     <h2 className="font-headline text-4xl md:text-5xl font-bold">More Than a Bookstore</h2>
                     <p className="mt-4 text-lg text-muted-foreground">Three pillars define the FrenchMarket experience.</p>
                </div>

                <div className="relative w-full max-w-xl h-64">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            style={{ opacity: opacities[index] }}
                            className="absolute inset-0 flex flex-col items-center justify-center"
                        >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 mb-6">
                               <pillar.icon className="h-8 w-8 text-foreground" />
                           </div>
                           <h3 className="font-headline text-2xl font-bold">{pillar.title}</h3>
                           <p className="mt-2 text-muted-foreground">{pillar.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
