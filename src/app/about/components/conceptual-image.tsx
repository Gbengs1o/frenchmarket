import Image from 'next/image';

export const ConceptualImage = () => {
    return (
        <div className="container mx-auto px-4 my-16">
            <div className="rounded-xl overflow-hidden shadow-xl">
                <Image src="/images/3.png" alt="A conceptual image representing the fusion of Nigerian and French cultures through literature" width={1600} height={900} className="w-full h-auto object-cover"/>
            </div>
        </div>
    );
}
