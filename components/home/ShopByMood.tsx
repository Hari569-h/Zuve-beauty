'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function ShopByMood() {
    const [hoveredMood, setHoveredMood] = useState<'soft' | 'dark' | null>(null);

    return (
        <section className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden bg-glamour-dark">
            {/* Soft Muse Side */}
            <Link
                href="/collections"
                className="relative flex-1 h-[50vh] md:h-full group cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-white/10"
                onMouseEnter={() => setHoveredMood('soft')}
                onMouseLeave={() => setHoveredMood(null)}
            >
                <div className={`absolute inset-0 bg-[#F9F5F0] transition-opacity duration-700 ${hoveredMood === 'dark' ? 'opacity-30' : 'opacity-100'}`} />

                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 text-center transition-transform duration-700 group-hover:scale-105">
                    <motion.span
                        className="font-sans text-glamour-dark text-xs tracking-[0.3em] uppercase mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        For The Day
                    </motion.span>
                    <motion.h2
                        className="font-serif text-5xl md:text-7xl text-glamour-dark italic mb-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        Soft Muse
                    </motion.h2>
                    <span className="inline-block px-8 py-3 border border-glamour-dark text-glamour-dark text-xs tracking-widest uppercase hover:bg-glamour-dark hover:text-white transition-colors duration-300">
                        Shop Collection
                    </span>
                </div>

                {/* Optional: Add background image here with opacity control */}
                <div className="absolute inset-0 opacity-10 mix-blend-multiply bg-[url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
            </Link>

            {/* Dark Siren Side */}
            <Link
                href="/collections"
                className="relative flex-1 h-[50vh] md:h-full group cursor-pointer overflow-hidden"
                onMouseEnter={() => setHoveredMood('dark')}
                onMouseLeave={() => setHoveredMood(null)}
            >
                <div className={`absolute inset-0 bg-[#2A0A10] transition-opacity duration-700 ${hoveredMood === 'soft' ? 'opacity-30' : 'opacity-100'}`} />

                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 text-center transition-transform duration-700 group-hover:scale-105">
                    <motion.span
                        className="font-sans text-white/80 text-xs tracking-[0.3em] uppercase mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        For The Night
                    </motion.span>
                    <motion.h2
                        className="font-serif text-5xl md:text-7xl text-white italic mb-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        Dark Siren
                    </motion.h2>
                    <span className="inline-block px-8 py-3 border border-white/30 text-white text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300">
                        Shop Collection
                    </span>
                </div>

                <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2550&auto=format&fit=crop')] bg-cover bg-center" />
            </Link>
        </section>
    );
}
