import Image from 'next/image';
import type { Metadata } from 'next';
import { BookText, PenTool, Users, Milestone } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Our Story | FrenchMarket',
    description: 'Discover the story, mission, and visionary founder behind FrenchMarket.',
};

// --- Data for the Founder's Journey ---
const journeyMilestones = [
    {
        title: 'Lead Educator & Curriculum Developer',
        description: 'At institutions like Greenwood House School, Paul developed blended Nigerian-French curricula, shaping the next generation of French speakers.',
        year: '2022 - Present',
    },
    {
        title: 'Mastery of the Craft & Vision',
        description: 'Achieved a Masters in French from the prestigious University of Lagos, solidifying the academic expertise that forms the foundation of FrenchMarket\'s curation.',
        year: '2020',
    },
    {
        title: 'Fostering Language in the Community',
        description: 'Served as an NYSC Foreign Language Trainer and taught at the renowned Alliance Française, honing methods to make French accessible and engaging for all.',
        year: '2019',
    },
    {
        title: 'The Foundation of a Passion',
        description: 'Graduated with a B.A. in French, where a deep passion for the language and its cultural bridges was formally ignited and pursued.',
        year: '2015',
    },
];


export default function AboutPage() {
    return (
        <div className="bg-background text-foreground">

            {/* Section 1: Hero */}
            <header className="container mx-auto px-4 py-24 text-center">
                <h1 className="font-headline text-5xl md:text-7xl font-bold">
                    A Passion for Language, a Bridge Between Cultures.
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                    FrenchMarket is more than a bookstore. It's the realization of a lifelong journey to connect Nigeria and the Francophone world, one story at a time.
                </p>
            </header>

            {/* Section 2: Main Image */}
            <div className="container mx-auto px-4">
                 <div className="rounded-xl overflow-hidden shadow-xl">
                    <Image
                        src="/images/3.png" // Replace with a compelling brand image
                        alt="A conceptual image representing the fusion of Nigerian and French cultures through literature"
                        width={1600}
                        height={900}
                        className="w-full h-auto object-cover"
                    />
                </div>
            </div>

            {/* Section 3: Our Story & Mission */}
            <section className="container mx-auto px-4 py-24">
                <div className="prose prose-lg max-w-4xl mx-auto text-foreground">
                    <h2 className="font-headline text-4xl font-bold">Our Story</h2>
                    <p>
                        In a nation at the heart of West Africa, surrounded by French-speaking neighbours, we saw not a barrier, but a beautiful opportunity. An opportunity to build bridges of understanding through the universal power of literature. FrenchMarket was born from this vision—a curated space dedicated to celebrating stories, fostering learning, and connecting communities.
                    </p>
                    <p>
                        We believe that a single book can open a new world. Our mission is to meticulously select and deliver the finest French literature and learning materials to Nigeria, empowering a new generation of readers, thinkers, and global citizens.
                    </p>
                </div>
            </section>

            {/* Section 4: Meet the Founder */}
            <section className="bg-gray-50/70 py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-5 gap-12 items-center">
                        <div className="md:col-span-2">
                             <Image
                                src="/images/3.png" // Replace with a professional photo of the founder
                                alt="Akpasi Ogheneruemu Paul, Founder of FrenchMarket"
                                width={500}
                                height={600}
                                className="rounded-lg shadow-lg w-full h-auto object-cover"
                            />
                        </div>
                        <div className="md:col-span-3">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">The Visionary</h3>
                            <h2 className="font-headline text-4xl md:text-5xl font-bold mt-2">
                                Akpasi Ogheneruemu Paul
                            </h2>
                             <p className="mt-6 text-lg text-muted-foreground">
                                Paul is the heart and soul of FrenchMarket. A unique fusion of a passionate linguist, a skilled graphic designer, and a dedicated educator, he embodies the very bridge our company seeks to build. His academic journey, culminating in a Master's in French from the University of Lagos, provides the intellectual rigor behind our curated collection.
                            </p>
                             <p className="mt-4 text-lg text-muted-foreground">
                                His extensive experience teaching in diverse environments—from Alliance Française to leading Nigerian schools—fuels our educational mission, ensuring every book and resource is chosen with a learner's journey in mind.
                            </p>
                            <blockquote className="mt-8 border-l-4 border-gray-300 pl-6 italic text-muted-foreground">
                                "Language is more than words; it's a bridge to new worlds, new perspectives, and deeper human connection. My goal with FrenchMarket is to hand you the keys to that bridge."
                            </blockquote>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: Founder's Journey */}
            <section className="container mx-auto px-4 py-24 max-w-4xl">
                 <div className="text-center mb-16">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold">A Journey of Dedication</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Our expertise is built on a foundation of academic achievement and hands-on experience.
                    </p>
                </div>
                 <div className="relative">
                    {/* The vertical line */}
                    <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-200" aria-hidden="true"></div>
                    <div className="space-y-12">
                        {journeyMilestones.map((item, index) => (
                            <div key={index} className="relative pl-12">
                                <div className="absolute left-4 top-1 -translate-x-1/2 w-4 h-4 bg-background rounded-full border-2 border-foreground"></div>
                                <p className="text-sm font-semibold text-foreground">{item.year}</p>
                                <h4 className="mt-1 font-headline text-xl font-bold">{item.title}</h4>
                                <p className="mt-2 text-muted-foreground">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 6: Our Pillars */}
             <section className="bg-gray-50/70 py-24">
                <div className="container mx-auto px-4">
                     <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headline text-4xl md:text-5xl font-bold">More Than a Bookstore</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                           Three pillars define the FrenchMarket experience.
                        </p>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 max-w-6xl mx-auto">
                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200">
                                <BookText className="h-8 w-8 text-foreground" />
                            </div>
                            <h3 className="mt-6 font-headline text-2xl font-bold">Expert Curation</h3>
                            <p className="mt-2 text-muted-foreground">Every item is hand-picked by a language expert, ensuring authenticity, quality, and cultural relevance.</p>
                        </div>
                         <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200">
                                <PenTool className="h-8 w-8 text-foreground" />
                            </div>
                            <h3 className="mt-6 font-headline text-2xl font-bold">Aesthetic Passion</h3>
                            <p className="mt-2 text-muted-foreground">As designers and artists, we believe in the beauty of the book, from its cover to its content.</p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200">
                                <Users className="h-8 w-8 text-foreground" />
                            </div>
                            <h3 className="mt-6 font-headline text-2xl font-bold">Community Focus</h3>
                            <p className="mt-2 text-muted-foreground">We are building a vibrant hub for learners, readers, and anyone curious about Francophone culture.</p>
                        </div>
                    </div>
                </div>
             </section>
        </div>
    );
}