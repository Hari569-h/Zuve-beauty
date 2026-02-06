'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const CATEGORIES = [
    {
        id: 'soft-muse',
        name: 'The Soft Muse',
        subtitle: 'Ethereal & Delicate',
        image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2070&auto=format&fit=crop',
        colSpan: 'col-span-1 md:col-span-6'
    },
    {
        id: 'dark-siren',
        name: 'The Dark Siren',
        subtitle: 'Bold & Mysterious',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
        colSpan: 'col-span-1 md:col-span-6'
    },
    {
        id: 'best-sellers',
        name: 'Icons',
        subtitle: 'Best Sellers',
        image: 'https://images.unsplash.com/photo-1632922267756-9b71242b1592?q=80&w=1887&auto=format&fit=crop',
        colSpan: 'col-span-1 md:col-span-4'
    },
    {
        id: 'new-in',
        name: 'New Arrivals',
        subtitle: 'Fresh Cuts',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1887&auto=format&fit=crop',
        colSpan: 'col-span-1 md:col-span-4'
    },
    {
        id: 'accessories',
        name: 'Essentials',
        subtitle: 'Tools & Care',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403cc2?q=80&w=1887&auto=format&fit=crop',
        colSpan: 'col-span-1 md:col-span-4'
    },
];

export default function PremiumCategoryGrid() {
    return (
        <section className="py-20 px-4 bg-white">
            <div className="max-w-[1600px] mx-auto">
                <motion.div
                    className="mb-16 flex flex-col md:flex-row justify-between items-end border-b border-black/10 pb-8"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-serif text-5xl md:text-7xl text-glamour-dark leading-[0.9]">
                        Curated <br /> <span className="italic text-glamour-gold">Collections</span>
                    </h2>
                    <Link href="/shop" className="hidden md:block text-xs font-sans tracking-[0.2em] uppercase hover:text-glamour-gold transition-colors pb-2">
                        View Full Catalog
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {CATEGORIES.map((cat, i) => (
                        <Link href={`/shop?category=${cat.id}`} key={cat.id} className={`${cat.colSpan} group relative h-[500px] overflow-hidden`}>
                            <motion.div
                                className="w-full h-full relative"
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500" />
                                <motion.img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12">
                                    <h3 className="text-white font-serif text-3xl md:text-4xl italic mb-2 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                        {cat.subtitle}
                                    </h3>
                                    <h2 className="text-white font-sans text-4xl md:text-5xl font-bold uppercase tracking-tighter transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-500">
                                        {cat.name}
                                    </h2>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
