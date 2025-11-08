"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

export const FounderSection = () => {
    const textVariant = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } } };
    return (
        <section className="relative bg-gray-50/70 py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <div className="md:sticky md:top-24">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }}>
                            <Image src="/images/given lecture.png" alt="Akpasi Ogheneruemu Paul, Founder of FrenchMarket" width={500} height={600} className="rounded-lg shadow-2xl w-full h-auto object-cover"/>
                        </motion.div>
                    </div>
                    <div className="space-y-12">
                         <motion.div variants={textVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">The Visionary</h3>
                            <h2 className="font-headline text-4xl md:text-5xl font-bold mt-2">Akpasi Ogheneruemu Paul</h2>
                        </motion.div>
                         <motion.div variants={textVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
                            <p className="text-lg text-muted-foreground">Paul is the heart and soul of FrenchMarket. A unique fusion of a passionate linguist, a skilled graphic designer, and a dedicated educator, he embodies the very bridge our company seeks to build.</p>
                        </motion.div>
                         <motion.div variants={textVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
                             <p className="text-lg text-muted-foreground">His extensive experience teaching in diverse environments—from Alliance Française to leading Nigerian schools—fuels our educational mission, ensuring every book and resource is chosen with a learner's journey in mind.</p>
                        </motion.div>
                        <motion.div variants={textVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
                            <blockquote className="border-l-4 border-gray-300 pl-6 italic text-muted-foreground text-xl">"Language is more than words; it's a bridge to new worlds, new perspectives, and deeper human connection."</blockquote>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
