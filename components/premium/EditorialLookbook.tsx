'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/data';

export default function EditorialLookbook() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section ref={containerRef} className="py-32 bg-black min-h-screen flex flex-col justify-center overflow-hidden border-t border-white/10">
            <div className="px-6 md:px-12 mb-20 flex justify-between items-end">
                <motion.h2
                    className="font-serif text-6xl md:text-8xl text-white"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    The <span className="italic text-glamour-gold">Lookbook</span>
                </motion.h2>
                <div className="hidden md:block text-right">
                    <p className="text-white/50 text-xs tracking-widest uppercase mb-2">Season 2024</p>
                    <p className="text-white text-sm font-serif italic">Vol. 02 — Dark Romance</p>
                </div>
            </div>

            {/* Horizontal Scroll Track */}
            <div className="w-full overflow-x-hidden">
                <motion.div style={{ x }} className="flex gap-12 pl-6 md:pl-12 w-max">
                    {PRODUCTS.map((product, i) => (
                        <Link href={`/product/${product.slug}`} key={i} className="group relative w-[300px] md:w-[400px] flex-shrink-0">
                            <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-[0.16,1,0.3,1]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-[1.5s]"
                                />
                            </div>
                            <div className="mt-6 flex justify-between items-start opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                                <div>
                                    <span className="block text-[10px] text-glamour-gold tracking-[0.2em] uppercase mb-2">0{i + 1}</span>
                                    <h3 className="font-serif text-2xl text-white">{product.name}</h3>
                                </div>
                                <span className="text-sm font-sans text-white border border-white/20 px-4 py-2 rounded-full group-hover:bg-white group-hover:text-black transition-all">
                                    Shop
                                </span>
                            </div>
                        </Link>
                    ))}
                    {/* Add a "View All" card */}
                    <Link href="/shop" className="w-[300px] md:w-[400px] flex-shrink-0 bg-white/5 flex items-center justify-center group hover:bg-white/10 transition-colors">
                        <span className="font-serif text-4xl text-white italic group-hover:text-glamour-gold transition-colors">View All Creates</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
