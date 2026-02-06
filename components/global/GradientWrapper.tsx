'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode } from 'react';

interface GradientWrapperProps {
    children: ReactNode;
}

export default function GradientWrapper({ children }: GradientWrapperProps) {
    const { scrollYProgress } = useScroll();

    // Map scroll progress to background colors
    // 0% (Top/Hero): #000000 (Black - Dark/Mysterious)
    // 30%: #E8D6C9 (Soft Beige - "Soft Muse" Zone)
    // 70%: #3A0F1A (Deep Plum - "Dark Siren" Zone)
    // 100%: #000000 (Black - Footer)

    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.3, 0.7, 1],
        ['#000000', '#E8D6C9', '#3A0F1A', '#000000']
    );

    return (
        <motion.div
            style={{ backgroundColor }}
            className="min-h-screen transition-colors duration-300"
        >
            {children}
        </motion.div>
    );
}
