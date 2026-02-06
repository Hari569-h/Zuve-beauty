'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StaggerTextProps {
    children: string;
    className?: string;
    delay?: number;
}

export default function StaggerText({ children, className = '', delay = 0 }: StaggerTextProps) {
    const words = children.split(' ');

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: delay
            },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring' as const,
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
        },
    };

    return (
        <motion.span
            className={className}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {words.map((word, index) => (
                <motion.span
                    variants={child}
                    key={index}
                    className="inline-block mr-[0.4em]"
                >
                    {word}
                </motion.span>
            ))}
        </motion.span>
    );
}
