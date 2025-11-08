"use client";

import { motion } from 'framer-motion';

export const AnimatedHero = () => {
    const line1 = "A Passion for Language,";
    const line2 = "a Bridge Between Cultures.";
    const sentence = { hidden: { opacity: 1 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
    const letter = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };
    return (
        <header className="container mx-auto px-4 py-32 text-center">
            <motion.h1 className="font-headline text-5xl md:text-7xl font-bold" variants={sentence} initial="hidden" animate="visible">
                {line1.split("").map((char, index) => (<motion.span key={char + "-" + index} variants={letter}>{char}</motion.span>))}
                <br />
                {line2.split("").map((char, index) => (<motion.span key={char + "-" + index} variants={letter}>{char}</motion.span>))}
            </motion.h1>
            <motion.p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2 }}>
                FrenchMarket is more than a bookstore. It's the realization of a lifelong journey to connect Nigeria and the Francophone world, one story at a time.
            </motion.p>
        </header>
    );
};
