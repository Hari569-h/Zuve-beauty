'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function StatementBanner() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

    return (
        <section ref={containerRef} className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
            {/* Parallax Background */}
            <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
                <img
                    src="https://images.unsplash.com/photo-1596944924616-b0bb121f428c?q=80&w=2070&auto=format&fit=crop"
                    alt="Background"
                    className="w-full h-full object-cover brightness-[0.6]"
                />
            </motion.div>

            {/* Floating Content */}
            <div className="relative z-10 text-center max-w-4xl px-6 mix-blend-difference">
                <motion.h2
                    className="font-serif text-5xl md:text-8xl text-white leading-tight mb-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    "Not just a nail. <br /> <span className="italic text-glamour-gold">A Manifestation.</span>"
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 1 }}
                >
                    <div className="w-[1px] h-24 bg-white mx-auto mb-8" />
                    <p className="font-sans text-white text-xs md:text-sm tracking-[0.3em] uppercase">
                        The ZUVĒ Philosophy
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
