'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Instagram } from 'lucide-react';

const socialImages = [
    "/products/cupids-blush.png",
    "/products/velvet-noir.png",
    "/products/desert-rose.png",
    "/products/midnight-muse.png",
    "/products/bare-elegance.png",
    "/products/crimson-kiss.png",
    // Repeat for seamless scrolling
    "/products/cupids-blush.png",
    "/products/velvet-noir.png"
];

export default function SocialGallery() {
    return (
        <section className="py-24 overflow-hidden bg-glamour-beige">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-12 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-serif text-3xl md:text-4xl italic mb-3 text-glamour-dark">As Seen On You</h2>
                    <a href="https://instagram.com" target="_blank" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-gray-500 hover:text-glamour-gold transition-colors">
                        <Instagram size={14} /> @ZuveBeauty
                    </a>
                </motion.div>
            </div>

            {/* Infinite Scroll Marquee */}
            <div className="relative w-full flex overflow-x-hidden">
                <div className="flex animate-marquee gap-4 px-4">
                    {/* Duplicate images for seamless loop */}
                    {[...socialImages, ...socialImages].map((img, i) => (
                        <div key={i} className="relative w-[200px] md:w-[300px] aspect-square flex-shrink-0 bg-gray-200 group overflow-hidden pl-0">
                            <Image
                                src={img}
                                alt={`Zuve Client ${i}`}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram className="text-white" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Second loop for continuity */}
                <div className="flex animate-marquee2 gap-4 absolute top-0 left-0 px-4">
                    {[...socialImages, ...socialImages].map((img, i) => (
                        <div key={i} className="relative w-[200px] md:w-[300px] aspect-square flex-shrink-0 bg-gray-200 group overflow-hidden pl-0">
                            <Image
                                src={img}
                                alt={`Zuve Client ${i}`}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram className="text-white" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                }
                .animate-marquee2 {
                    animation: marquee2 40s linear infinite;
                }
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-100%); }
                }
                @keyframes marquee2 {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(0%); }
                }
            `}</style>
        </section>
    );
}
