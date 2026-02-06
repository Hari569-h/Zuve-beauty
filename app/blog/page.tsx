'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const posts = [
    {
        title: "The Return of Deep Reds",
        category: "Trend Report",
        excerpt: "Why wine, plum, and oxblood are dominating this season's sovereign aesthetic.",
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200",
        date: "Oct 24, 2024"
    },
    {
        title: "5 Minutes to Flawless Application",
        category: "Tutorial",
        excerpt: "Master the art of the press-on with our expert guide to zero-lift wear.",
        image: "https://images.unsplash.com/photo-1632910121591-29e2f4e9185a?q=80&w=1200",
        date: "Oct 18, 2024"
    },
    {
        title: "The Soft Muse Edit",
        category: "Inspiration",
        excerpt: "Curating a wardrobe of nudes and whites for the minimalist.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200",
        date: "Oct 10, 2024"
    }
];

export default function Blog() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-6xl italic text-glamour-dark mb-4">The Journal</h1>
                    <p className="font-sans text-gray-400 text-xs uppercase tracking-widest">Beauty • Culture • Sovereignty</p>
                </div>

                {/* Featured / Hero Post could go here */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            className="group cursor-pointer"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="relative aspect-[4/3] overflow-hidden mb-6">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="font-sans text-[10px] tracking-widest uppercase text-glamour-gold">{post.category}</span>
                                <span className="font-sans text-[10px] text-gray-400">{post.date}</span>
                            </div>
                            <h3 className="font-serif text-2xl mb-3 group-hover:text-glamour-gold transition-colors">{post.title}</h3>
                            <p className="font-sans text-sm text-gray-500 leading-relaxed max-w-sm">{post.excerpt}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
