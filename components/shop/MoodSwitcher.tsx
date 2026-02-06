'use client';

import { motion } from 'framer-motion';
import { useMoodStore } from '@/store/moodStore';

export default function MoodSwitcher() {
    const { currentMood, setMood } = useMoodStore();

    const scrollToZone = (mood: 'soft-muse' | 'dark-siren') => {
        setMood(mood);
        const targetId = mood === 'soft-muse' ? 'soft-muse-zone' : 'dark-siren-zone';
        const element = document.getElementById(targetId);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 backdrop-blur-lg bg-white/20 rounded-full p-2 border border-white/30 shadow-2xl"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
        >
            <div className="flex gap-2">
                <button
                    onClick={() => scrollToZone('soft-muse')}
                    className={`px-6 py-3 rounded-full font-inter font-semibold text-sm tracking-wide transition-all duration-300 ${currentMood === 'soft-muse'
                            ? 'bg-soft-muse-tan text-neutral-black shadow-lg scale-105'
                            : 'bg-transparent text-white hover:bg-white/10'
                        }`}
                >
                    SOFT MUSE
                </button>
                <button
                    onClick={() => scrollToZone('dark-siren')}
                    className={`px-6 py-3 rounded-full font-inter font-semibold text-sm tracking-wide transition-all duration-300 ${currentMood === 'dark-siren'
                            ? 'bg-dark-siren-red text-white shadow-lg scale-105'
                            : 'bg-transparent text-white hover:bg-white/10'
                        }`}
                >
                    DARK SIREN
                </button>
            </div>
        </motion.div>
    );
}
