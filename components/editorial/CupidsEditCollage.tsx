'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Image from 'next/image';

export default function CupidsEditExact() {
    return (
        <section className="relative min-h-screen bg-cupid-pink py-12 md:py-20 px-6 md:px-12">
            {/* MASSIVE "CUPID'S EDIT" Header - Overlapping Everything */}
            <div className="relative z-30 mb-8">
                <h1 className="font-playfair font-bold italic text-cupid-red text-[8rem] md:text-[16rem] leading-none tracking-tight">
                    CUPID'S
                    <br />
                    <span className="block ml-8 md:ml-20">Edit</span>
                </h1>
            </div>

            {/* Heart Icon + Description */}
            <div className="relative z-20 max-w-md mb-12">
                <Heart className="text-cupid-red fill-cupid-red mb-4" size={48} />
                <p className="font-inter text-dark-plum text-sm leading-relaxed">
                    Soft, romantic, and effortlessly chic. This collection celebrates
                    the beauty of femininity with blush pinks, rose golds, and delicate nudes.
                </p>
            </div>

            {/* Photo Collage Grid - EXACT Faked It Layout */}
            <div className="relative grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4 mb-16">
                {/* Row 1 - Top Images */}
                <motion.div
                    className="col-span-1 md:col-span-2 aspect-square bg-white overflow-hidden shadow-lg relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Image
                        src="https://images.unsplash.com/photo-1632910121591-29e2f4e9185a?q=80&w=800"
                        alt="Hands + Nails"
                        fill
                        className="object-cover"
                    />
                </motion.div>

                <motion.div
                    className="col-span-1 md:col-span-2 aspect-square bg-white overflow-hidden shadow-lg relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <Image
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800"
                        alt="Model Portrait"
                        fill
                        className="object-cover"
                    />
                </motion.div>

                <motion.div
                    className="col-span-2 md:col-span-2 grid grid-cols-2 gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="aspect-square bg-white overflow-hidden shadow-lg relative">
                        <Image src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=600" alt="Detail" fill className="object-cover" />
                    </div>
                    <div className="aspect-square bg-white overflow-hidden shadow-lg relative">
                        <Image src="https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=600" alt="Close-up" fill className="object-cover" />
                    </div>
                    <div className="aspect-square bg-white overflow-hidden shadow-lg relative">
                        <Image src="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=600" alt="Texture" fill className="object-cover" />
                    </div>
                    <div className="aspect-square bg-white overflow-hidden shadow-lg relative">
                        <Image src="https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=600" alt="Product" fill className="object-cover" />
                    </div>
                </motion.div>
            </div>

            {/* "Latest Collection" Section */}
            <div className="relative mb-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {/* Product Image */}
                    <motion.div
                        className="aspect-[3/4] bg-white shadow-xl overflow-hidden relative"
                        initial={{ opacity: 0, rotate: -3 }}
                        whileInView={{ opacity: 1, rotate: 0 }}
                        viewport={{ once: true }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800"
                            alt="Product Box"
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    {/* Text Block */}
                    <div className="md:col-span-2">
                        <h3 className="font-playfair font-bold italic text-cupid-red text-6xl md:text-8xl mb-6 leading-none">
                            Latest Collection
                        </h3>
                        <p className="font-inter text-dark-plum text-base md:text-lg leading-relaxed mb-8 max-w-xl">
                            Introducing our newest shades designed for the modern romantic.
                            Each press-on set is crafted with precision and infused with love.
                        </p>

                        {/* Photo Grid */}
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937",
                                "https://images.unsplash.com/photo-1629198688000-71f23e745b6e",
                                "https://images.unsplash.com/photo-1496747611176-843222e1e57c"
                            ].map((img, i) => (
                                <div key={i} className="aspect-square bg-white shadow-lg overflow-hidden relative">
                                    <Image
                                        src={img + "?q=80&w=600"}
                                        alt={`Photo ${i}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* "PACK IN THE FEMININE" Badge */}
            <motion.div
                className="inline-block bg-cupid-red text-white px-8 py-4 rotate-2 shadow-xl mb-8"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
            >
                <p className="font-inter font-bold text-sm tracking-widest">PACK IN THE FEMININE</p>
            </motion.div>

            <h2 className="font-playfair font-bold italic text-dark-plum text-7xl md:text-10xl mb-4 leading-none">
                The Feminine
            </h2>
            <p className="font-inter text-dark-plum/70 text-lg max-w-2xl">
                Celebrate your softer side with shades that speak to elegance and grace.
            </p>
        </section>
    );
}
