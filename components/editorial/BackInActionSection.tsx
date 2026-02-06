'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const productImages = [
    "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=600",
    "https://images.unsplash.com/photo-1632910121591-29e2f4e9185a?q=80&w=600",
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=600",
    "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=600"
];

const names = ["CUPID'S BLUSH", "VELVET NOIR", "SUGAR RUSH", "DESERT ROSE"];

export default function BackInActionSection() {
    return (
        <section className="relative bg-cupid-pink py-20 px-6 md:px-12">
            {/* Product Grid with "faked it" labels */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
                {[
                    { badge: 'LAUNCH EDITION' },
                    { badge: 'NEW' },
                    { badge: 'RESTOCK' },
                    { badge: 'RESTOCK' },
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        className="group relative"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                    >
                        {/* Product Card */}
                        <div className="relative aspect-[3/4] bg-white shadow-lg overflow-hidden">
                            <Image
                                src={productImages[i % productImages.length]}
                                alt={names[i % names.length]}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Badge */}
                            <div className="absolute top-3 left-3 bg-cupid-red text-white px-3 py-1 text-xs font-inter font-bold tracking-wider z-10">
                                {item.badge}
                            </div>
                        </div>

                        {/* Product Name */}
                        <div className="mt-3 text-center">
                            <h3 className="font-playfair italic text-cupid-red text-xl mb-1">
                                {names[i % names.length]}
                            </h3>
                            <p className="font-inter text-dark-plum text-sm">$28.00</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* "BACK IN ACTION" Section */}
            <div className="text-center mb-16">
                <motion.div
                    className="inline-block bg-cupid-red text-white px-8 py-4 -rotate-2 shadow-xl mb-8"
                    initial={{ opacity: 0, rotate: -5 }}
                    whileInView={{ opacity: 1, rotate: -2 }}
                    viewport={{ once: true }}
                >
                    <p className="font-inter font-bold text-sm tracking-widest">RESTOCKS</p>
                </motion.div>

                <h2 className="font-playfair font-bold italic text-dark-plum text-8xl md:text-12xl leading-none mb-6">
                    BACK IN
                    <br />
                    ACTION
                </h2>
                <p className="font-inter text-dark-plum/70 text-lg max-w-xl mx-auto">
                    Your favorites are back in stock. Limited quantities available.
                </p>
            </div>

            {/* More Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {[0, 1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        className="group relative"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <div className="relative aspect-[3/4] bg-white shadow-lg overflow-hidden group-hover:shadow-2xl transition-shadow">
                            <Image
                                src={productImages[(i + 2) % productImages.length]}
                                alt="Product"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            <div className="absolute top-3 left-3 bg-cupid-red text-white px-3 py-1 text-xs font-inter font-bold tracking-wider z-10">
                                LIMITED
                            </div>
                        </div>

                        <div className="mt-3 text-center">
                            <h3 className="font-playfair italic text-cupid-red text-xl mb-1">
                                {names[(i + 2) % names.length]}
                            </h3>
                            <p className="font-inter text-dark-plum text-sm">$28.00</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
