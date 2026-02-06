'use client';

import { motion } from 'framer-motion';
import { PRODUCTS } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FeaturedCollections() {
    return (
        <section className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-[1400px] mx-auto text-center">
                <h2 className="font-serif text-3xl md:text-4xl text-glamour-dark mb-16">
                    Curated Collections
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
                    {PRODUCTS.slice(0, 6).map((product, i) => (
                        <Link
                            href={`/product/${product.slug}`}
                            key={product.id}
                        >
                            <motion.div
                                className="group cursor-pointer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                {/* Product Image Frame - Light Grey Background */}
                                <div className="bg-[#FAFAFA] aspect-square mb-6 flex items-center justify-center relative overflow-hidden text-center">
                                    {/* Placeholder maintained for clean look */}
                                    <div className="w-2/3 h-2/3 bg-white shadow-sm flex items-center justify-center">
                                        <p className="text-glamour-gold/30 italic font-serif text-sm">
                                            {product.name} Shot
                                        </p>
                                    </div>

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button className="bg-white text-glamour-dark px-6 py-2 text-xs uppercase tracking-widest shadow-md transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                            Quick Add
                                        </button>
                                    </div>
                                </div>

                                {/* Minimal Info */}
                                <h3 className="font-sans text-sm font-medium text-glamour-dark mb-2 group-hover:text-glamour-gold transition-colors">
                                    {product.name}
                                </h3>
                                <p className="font-sans text-xs text-glamour-grey">
                                    $ {product.price} USD
                                </p>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                <div className="mt-16">
                    <button className="font-sans text-xs tracking-[0.2em] text-glamour-dark border-b border-glamour-dark pb-1 hover:text-glamour-gold hover:border-glamour-gold transition-colors uppercase">
                        View All Shades
                    </button>
                </div>
            </div>
        </section>
    );
}
