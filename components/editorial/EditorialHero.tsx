'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function EditorialHero() {
    const scrollToContent = () => {
        const content = document.getElementById('editorial-content');
        content?.scrollIntoView({ behavior: 'smooth' });
    };

    // Letter-by-letter animation
    const letterVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.03,
                duration: 0.5,
                ease: 'easeOut' as const,
            },
        }),
    };

    const splitText = (text: string) => text.split('');

    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* Video Background - Dark/Moody */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-black via-dark-siren-plum to-dark-siren-brown">
                {/* In production, replace with actual video */}
                {/* <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/videos/hero-dark-mood.mp4" type="video/mp4" />
        </video> */}
            </div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Blend-Mode Typography Overlay */}
            <div className="relative z-10 h-full w-full px-6 md:px-12">
                {/* EMPOWERMENT - Top Left */}
                <motion.h1
                    className="absolute top-20 left-6 md:left-12 font-playfair font-bold italic text-white text-7xl md:text-10xl tracking-tight"
                    style={{ mixBlendMode: 'overlay' }}
                    initial="hidden"
                    animate="visible"
                >
                    {splitText('EMPOWERMENT').map((letter, i) => (
                        <motion.span
                            key={`emp-${i}`}
                            custom={i}
                            variants={letterVariants}
                            className="inline-block"
                        >
                            {letter}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* THROUGH - Middle Right */}
                <motion.h1
                    className="absolute top-1/2 right-6 md:right-12 -translate-y-1/2 font-playfair font-bold italic text-white text-6xl md:text-9xl tracking-tight"
                    style={{ mixBlendMode: 'overlay' }}
                    initial="hidden"
                    animate="visible"
                >
                    {splitText('THROUGH').map((letter, i) => (
                        <motion.span
                            key={`thr-${i}`}
                            custom={i + 11}
                            variants={letterVariants}
                            className="inline-block"
                        >
                            {letter}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* EXPRESSION - Bottom Center */}
                <motion.h1
                    className="absolute bottom-32 left-1/2 -translate-x-1/2 font-playfair font-bold italic text-white text-7xl md:text-11xl tracking-tight"
                    style={{ mixBlendMode: 'overlay' }}
                    initial="hidden"
                    animate="visible"
                >
                    {splitText('EXPRESSION').map((letter, i) => (
                        <motion.span
                            key={`exp-${i}`}
                            custom={i + 18}
                            variants={letterVariants}
                            className="inline-block"
                        >
                            {letter}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* Scroll Indicator */}
                <motion.button
                    onClick={scrollToContent}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown size={32} />
                </motion.button>
            </div>
        </div>
    );
}
