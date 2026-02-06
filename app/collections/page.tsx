'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const collections = [
    {
        name: "Soft Muse",
        description: "Ethereal nudes and delicate whites for your daily elegance.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
        link: "/shop?collection=soft-muse",
        theme: "light"
    },
    {
        name: "Dark Siren",
        description: "Bold wines and deep plums for your midnight confidence.",
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&auto=format&fit=crop",
        link: "/shop?collection=dark-siren",
        theme: "dark"
    },
    {
        name: "Soft Gel Premium",
        description: "The salon experience, reimagined. Durable and glossy.",
        image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1200&auto=format&fit=crop",
        link: "/shop?collection=soft-gel",
        theme: "light"
    },
    {
        name: "Bare Necessities",
        description: "Minimalist essentials for the understated sovereign.",
        image: "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=1200&auto=format&fit=crop",
        link: "/shop?collection=bare",
        theme: "dark"
    }
];

export default function Collections() {
    return (
        <main className="bg-glamour-beige min-h-screen">
            <Navbar />

            {/* Header */}
            <div className="pt-32 pb-16 px-6 md:px-12 max-w-[1400px] mx-auto text-center">
                <motion.h1
                    className="font-serif text-5xl md:text-7xl italic text-glamour-dark mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    The Collections
                </motion.h1>
                <motion.p
                    className="font-sans text-xs tracking-[0.2em] uppercase text-gray-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    Curated for every shade of you
                </motion.p>
            </div>

            {/* Collections Grid */}
            <div className="px-6 md:px-12 pb-24 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {collections.map((collection, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative h-[600px] w-full overflow-hidden block"
                    >
                        <Link href={collection.link} className="block w-full h-full">
                            <Image
                                src={collection.image}
                                alt={collection.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />

                            {/* Text Content */}
                            <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
                                <div className="flex justify-center md:translate-y-8 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <ArrowUpRight size={48} className="mb-6 opacity-80" />
                                </div>
                                <h2 className="font-serif text-4xl md:text-5xl italic mb-3">{collection.name}</h2>
                                <p className="font-sans text-sm tracking-wide opacity-90 max-w-sm">{collection.description}</p>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
