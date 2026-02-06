'use client';

import { motion } from 'framer-motion';

export default function InfiniteMarquee() {
    return (
        <section className="py-8 bg-glamour-dark overflow-hidden border-y border-white/10">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-24 items-center"
                    animate={{ x: '-50%' }}
                    transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
                >
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="flex gap-24 items-center">
                            <span className="font-serif text-4xl md:text-6xl text-transparent stroke-text text-outline-white italic opacity-30">
                                Elegance
                            </span>
                            <span className="w-2 h-2 rounded-full bg-glamour-gold/50" />
                            <span className="font-serif text-4xl md:text-6xl text-white">
                                Power
                            </span>
                            <span className="w-2 h-2 rounded-full bg-glamour-gold/50" />
                            <span className="font-serif text-4xl md:text-6xl text-transparent stroke-text text-outline-white italic opacity-30">
                                Duality
                            </span>
                            <span className="w-2 h-2 rounded-full bg-glamour-gold/50" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
