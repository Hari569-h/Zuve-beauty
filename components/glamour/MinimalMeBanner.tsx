'use client';

import { motion } from 'framer-motion';

export default function MinimalMeBanner() {
    return (
        <section className="py-20 px-6 md:px-12 h-[600px] w-full max-w-[1400px] mx-auto">
            <div className="relative w-full h-full bg-[#fcf8f5] overflow-hidden flex items-center">
                {/* Background Image - Clean Studio Shot */}
                <div
                    className="absolute inset-0 w-full h-full bg-[#FCF8F5] opacity-90"
                >
                    {/* Placeholder for Soft Muse Editorial */}
                    <div className="w-full h-full flex items-center justify-center font-serif text-glamour-gold/20 italic text-4xl">
                        Soft Muse Editorial Shot
                    </div>
                </div>

                {/* Content Box - Right aligned */}
                <div className="relative z-10 ml-auto w-full md:w-1/2 p-12 md:p-24 flex flex-col items-start bg-gradient-to-l from-white/90 via-white/50 to-transparent h-full justify-center">
                    <motion.h2
                        className="font-serif text-4xl md:text-5xl text-glamour-dark mb-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        The Soft Muse
                    </motion.h2>

                    <motion.p
                        className="font-sans text-glamour-grey text-sm md:text-base leading-relaxed mb-10 max-w-sm"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Understated elegance. Beige tones and soft pinks for the days you embrace your gentle power.
                    </motion.p>

                    <motion.button
                        className="px-10 py-4 bg-transparent border border-glamour-dark text-glamour-dark font-sans text-xs font-bold tracking-[0.15em] hover:bg-glamour-dark hover:text-white transition-all uppercase"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Explore Edit
                    </motion.button>
                </div>
            </div>
        </section>
    );
}
