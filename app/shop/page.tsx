'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { PRODUCTS } from '@/lib/data';

const filters = [
    { name: "Collection", options: ["Soft Muse", "Dark Siren", "Soft Gel Premium", "Bare Necessities"] },
    { name: "Shape", options: ["Almond", "Coffin", "Square", "Stiletto"] },
    { name: "Length", options: ["Short", "Medium", "Long", "Extra Long"] },
];

export default function Shop() {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    return (
        <main className="bg-glamour-light min-h-screen">
            <Navbar />

            <div className="pt-32 px-6 md:px-12 max-w-[1400px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-6">
                    <div>
                        <h1 className="font-serif text-4xl md:text-5xl italic text-glamour-dark mb-2">Shop All</h1>
                        <p className="font-sans text-xs tracking-widest text-gray-500 uppercase">{PRODUCTS.length} Products</p>
                    </div>

                    <button
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest hover:text-glamour-gold transition-colors mt-6 md:mt-0"
                    >
                        <SlidersHorizontal size={16} /> Filters
                    </button>
                </div>

                <div className="flex gap-12">
                    {/* Sidebar Filters - Desktop */}
                    <motion.aside
                        className={`hidden md:block w-64 flex-shrink-0 space-y-8 ${isFilterOpen ? 'block' : 'hidden'}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        {filters.map((filter) => (
                            <div key={filter.name}>
                                <h3 className="font-serif text-lg mb-4">{filter.name}</h3>
                                <div className="space-y-2">
                                    {filter.options.map((option) => (
                                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="w-4 h-4 border border-gray-300 rounded-sm group-hover:border-glamour-gold transition-colors" />
                                            <span className="font-sans text-sm text-gray-600 group-hover:text-glamour-dark transition-colors">{option}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.aside>

                    {/* Product Grid */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                        {PRODUCTS.map((product) => (
                            <Link href={`/product/${product.slug}`} key={product.id} className="group">
                                <div className="relative aspect-[3/4] overflow-hidden bg-white mb-4">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                </div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-serif text-lg group-hover:text-glamour-gold transition-colors">{product.name}</h3>
                                        <p className="font-sans text-[10px] tracking-widest uppercase text-gray-400">{product.category}</p>
                                    </div>
                                    <span className="font-sans text-sm">${product.price}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
