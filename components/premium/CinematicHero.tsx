'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CinematicHero() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black">
            {/* Video Background */}
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                    transform: `scale(${1 + scrollY * 0.0005})`,
                    transition: 'transform 0.1s ease-out'
                }}
            >
                <iframe
                    title="vimeo-player"
                    src="https://player.vimeo.com/video/1162049516?h=53784aedf0&autoplay=1&loop=1&muted=1&background=1&controls=0"
                    className="absolute top-1/2 left-1/2 w-[177.77777778vh] h-[56.25vw] min-h-full min-w-full object-cover"
                    style={{
                        transform: 'translate(-50%, -50%)',
                        border: 'none'
                    }}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                />
            </div>

            {/* Gradient Overlays for Depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

            {/* Vignette Effect */}
            <div className="absolute inset-0" style={{
                boxShadow: 'inset 0 0 200px rgba(0,0,0,0.8)'
            }} />

            {/* Scroll Indicator - Bottom Center */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2.5 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
            >
                <div className="flex flex-col items-center gap-2 text-white/70">
                    <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ChevronDown size={20} />
                    </motion.div>
                </div>
            </motion.div>

            {/* Bottom Fade to Next Section */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </section>
    );
}
