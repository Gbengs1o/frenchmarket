import { AnimatedHero } from './components/animated-hero';
import { ConceptualImage } from './components/conceptual-image';
import { FounderSection } from './components/founder-section';
import { JourneyTimeline } from './components/journey-timeline';
import { OurStory } from './components/our-story';
import { PillarsSection } from './components/pillars-section';

export default function AboutPage() {
    return (
        <div className="bg-background text-foreground overflow-x-hidden">
            <AnimatedHero />
            <ConceptualImage />
            <OurStory />
            <FounderSection />
            <JourneyTimeline />
            <PillarsSection />
        </div>
    );
}
