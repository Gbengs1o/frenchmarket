"use client";

import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

export const JourneyTimeline = () => {
    const journeyMilestones = [
        { year: '2022 - Present', title: 'Lead Educator & Curriculum Developer', description: 'At institutions like Greenwood House School, Paul developed blended Nigerian-French curricula, shaping the next generation of French speakers.' },
        { year: '2020', title: 'Mastery of the Craft & Vision', description: 'Achieved a Masters in French from the prestigious University of Lagos, solidifying the academic expertise that forms the foundation of FrenchMarket\'s curation.' },
        { year: '2019', title: 'Fostering Language in the Community', description: 'Served as an NYSC Foreign Language Trainer and taught at the renowned Alliance Française, honing methods to make French accessible and engaging for all.' },
        { year: '2015', title: 'The Foundation of a Passion', description: 'Graduated with a B.A. in French, where a deep passion for the language and its cultural bridges was formally ignited and pursued.' },
    ];
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end end"] });
    return (
        <section className="container mx-auto px-4 py-24 max-w-4xl">
            <div className="text-center mb-20">
                <h2 className="font-headline text-4xl md:text-5xl font-bold">A Journey of Dedication</h2>
                <p className="mt-4 text-lg text-muted-foreground">Our expertise is built on a foundation of academic achievement and hands-on experience.</p>
            </div>
            <div ref={ref} className="relative">
                <motion.div className="absolute left-4 top-0 w-0.5 bg-foreground origin-top" style={{ scaleY: scrollYProgress }} />
                <div className="space-y-4">
                    {journeyMilestones.map((item, index) => (
                        <motion.div key={index} className="relative pl-12 pb-12" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7 }}>
                            <div className="absolute left-4 top-1 -translate-x-1/2 w-4 h-4 bg-background rounded-full border-2 border-foreground" />
                            <p className="text-sm font-semibold text-foreground">{item.year}</p>
                            <h4 className="mt-1 font-headline text-xl font-bold">{item.title}</h4>
                            <p className="mt-2 text-muted-foreground">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
