'use client';

import { motion } from 'framer-motion';

const CATEGORIES = [
    { name: 'Soft Muse', label: 'Elegance & Grace', icon: '☁️' },
    { name: 'Dark Siren', label: 'Bold & Mysterious', icon: '🍷' },
    { name: 'New In', label: 'Fresh Drops', icon: '✨' },
    { name: 'Accessories', label: 'Care & Prep Kits', icon: '💅' },
];

export default function CategoryRow() {
    return (
        <section className="py-16 px-6 md:px-12 border-b border-gray-100">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                {CATEGORIES.map((cat, i) => (
                    <motion.div
                        key={i}
                        className="flex items-start gap-4 p-4 hover:bg-glamour-light/50 transition-colors cursor-pointer group"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <div className="text-2xl pt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                            {cat.icon}
                        </div>
                        <div>
                            <h3 className="font-serif text-lg text-glamour-dark mb-1 group-hover:text-glamour-gold transition-colors">
                                {cat.name}
                            </h3>
                            <p className="font-sans text-xs text-glamour-grey uppercase tracking-wider">
                                {cat.label}
                            </p>
                        </div>
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-glamour-gold text-lg">›</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
