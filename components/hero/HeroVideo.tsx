'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import StaggerText from '@/components/global/StaggerText';

export default function HeroVideo() {
    const scrollToShop = () => {
        const shopSection = document.getElementById('soft-muse-zone');
        shopSection?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* Video Background - Using placeholder gradient for demo */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-black via-dark-siren-plum to-dark-siren-brown">
                {/* In production, replace with: */}
                {/* <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-dark-mood.mp4" type="video/mp4" />
        </video> */}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                <h1 className="font-playfair font-bold italic text-white text-7xl md:text-9xl leading-none mb-8 tracking-tight">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <StaggerText delay={0.5}>EMPOWERMENT</StaggerText>
                        <br />
                        <StaggerText delay={0.8}>THROUGH</StaggerText>
                        <br />
                        <StaggerText delay={1.1}>EXPRESSION</StaggerText>
                    </motion.div>
                </h1>

                <motion.p
                    className="font-inter text-white/80 text-lg md:text-xl mb-12 max-w-2xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    Femininity in every shade. One day she is the Soft Muse. The next she is the Dark Siren.
                </motion.p>

                <motion.button
                    onClick={scrollToShop}
                    className="group relative px-12 py-4 bg-white text-black font-inter font-semibold text-sm tracking-widest overflow-hidden hover:scale-105 transition-transform"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                >
                    <span className="relative z-10">SHOP NOW</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-soft-muse-pink to-dark-siren-red opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.button>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-12 left-1/2 -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="text-white/60" size={32} />
                </motion.div>
            </div>
        </div>
    );
}
