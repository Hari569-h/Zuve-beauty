'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function GlamourHero() {
    return (
        <section className="relative w-full pt-32 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                {/* Left Content */}
                <div className="md:col-span-5">
                    <motion.h1
                        className="font-serif text-glamour-dark text-6xl md:text-[5rem] leading-[1.1] mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        Femininity
                        <br />
                        in Every Shade
                    </motion.h1>
                    <motion.p
                        className="font-sans text-glamour-grey text-sm tracking-wide mb-10 max-w-sm uppercase"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        From the soft muse to the dark siren. Discover your perfect press-on mood.
                    </motion.p>
                    <motion.button
                        onClick={() => window.scrollTo({ top: 1000, behavior: 'smooth' })}
                        className="px-8 py-3 bg-transparent border border-glamour-dark text-glamour-dark font-sans text-xs tracking-[0.2em] hover:bg-glamour-dark hover:text-white transition-colors uppercase"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Shop Collections
                    </motion.button>
                </div>

                {/* Right Images - Split Layout Preserved */}
                <div className="md:col-span-7 grid grid-cols-2 gap-4">
                    <motion.div
                        className="relative bg-glamour-light h-[500px]"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {/* Soft Muse Image */}
                        <div className="w-full h-full absolute inset-0 bg-[#F9F5F0] flex items-center justify-center">
                            <span className="font-serif italic text-glamour-gold/50">Soft Muse Visual</span>
                        </div>
                    </motion.div>
                    <motion.div
                        className="relative bg-glamour-light h-[500px]"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        {/* Dark Siren Image */}
                        <div className="w-full h-full absolute inset-0 bg-[#EFEFEF] flex items-center justify-center">
                            <span className="font-serif italic text-glamour-dark/50">Dark Siren Visual</span>
                        </div>

                        {/* Original Note Badge Preserved */}
                        <div className="absolute bottom-6 right-6 flex items-center gap-2 bg-white px-4 py-2 shadow-sm rounded-sm">
                            <span className="font-sans text-xs text-glamour-dark tracking-wide">Best Sellers</span>
                            <ArrowRight size={14} className="text-glamour-gold" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
