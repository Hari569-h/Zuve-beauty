'use client';

import { motion } from 'framer-motion';

export default function DarkFeminineSection() {
    return (
        <section className="relative bg-dark-burgundy min-h-screen py-20 px-6 md:px-12 flex items-center justify-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full bg-gradient-to-br from-dark-plum to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl">
                {/* Photo Grid - Top */}
                <div className="grid grid-cols-3 gap-4 mb-12">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            className="aspect-square bg-white/10 backdrop-blur-sm overflow-hidden"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="w-full h-full bg-gradient-to-br from-dark-plum to-cupid-burgundy flex items-center justify-center">
                                <span className="text-white/20 font-playfair italic text-lg">Model {i}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Text */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-playfair font-bold italic text-white text-8xl md:text-13xl leading-none mb-6">
                        THE DARK
                        <br />
                        FEMININE
                    </h2>
                    <p className="font-inter text-white/70 text-xl max-w-2xl mx-auto">
                        Unapologetically bold. Deep burgundies and rich plums for those who command attention.
                    </p>
                </motion.div>

                {/* Badge */}
                <motion.div
                    className="inline-block bg-white text-dark-burgundy px-8 py-4 rotate-3 shadow-2xl"
                    initial={{ opacity: 0, rotate: 6 }}
                    whileInView={{ opacity: 1, rotate: 3 }}
                    viewport={{ once: true }}
                >
                    <p className="font-inter font-bold text-sm tracking-widest">THE DARK FEMININE</p>
                </motion.div>
            </div>
        </section>
    );
}
