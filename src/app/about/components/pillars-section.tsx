"use client";

import { motion } from 'framer-motion';
import { BookText, PenTool, Users } from 'lucide-react';

const pillars = [
    { icon: BookText, title: "Expert Curation", description: "Every item is hand-picked by a language expert, ensuring authenticity, quality, and cultural relevance." },
    { icon: PenTool, title: "Aesthetic Passion", description: "As designers and artists, we believe in the beauty of the book, from its cover to its content." },
    { icon: Users, title: "Community Focus", description: "We are building a vibrant hub for learners, readers, and anyone curious about Francophone culture." },
];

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

export const PillarsSection = () => {
    return (
        <section className="bg-muted/30 py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                     <h2 className="font-headline text-4xl md:text-5xl font-bold">More Than a Bookstore</h2>
                     <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Three pillars define the FrenchMarket experience, guiding our curation and community engagement.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            className="text-center"
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.5 }}
                            variants={pillarVariants}
                        >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-background border shadow-sm mb-6">
                               <pillar.icon className="h-8 w-8 text-primary" />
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
