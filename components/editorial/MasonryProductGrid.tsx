'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    badge?: 'LAUNCH EDITION' | 'LOW STOCK' | 'RESTOCK';
    mood: 'soft-muse' | 'dark-siren';
    tall?: boolean; // For masonry effect
}

interface MasonryProductGridProps {
    products: Product[];
    mood: 'soft-muse' | 'dark-siren';
}

export default function MasonryProductGrid({ products, mood }: MasonryProductGridProps) {
    const filteredProducts = products.filter((p) => p.mood === mood);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-auto">
            {filteredProducts.map((product, index) => {
                // Random rotation for polaroid effect
                const rotations = ['rotate-0', '-rotate-1', 'rotate-1', '-rotate-2', 'rotate-2'];
                const rotation = rotations[index % rotations.length];

                return (
                    <motion.div
                        key={product.id}
                        className={`group relative ${product.tall ? 'md:row-span-2' : ''} ${rotation}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        {/* Product Card */}
                        <div className="relative aspect-[3/4] bg-white overflow-hidden shadow-lg">
                            {/* Placeholder Image */}
                            <div className={`w-full h-full bg-gradient-to-br transition-transform duration-700 group-hover:scale-110 ${mood === 'soft-muse'
                                    ? 'from-soft-muse-beige to-soft-muse-pink'
                                    : 'from-dark-siren-plum to-dark-siren-red'
                                }`}>
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-playfair italic text-sm">
                                    {product.name}
                                </div>
                            </div>

                            {/* Badge */}
                            {product.badge && (
                                <div className="absolute top-3 left-3 px-3 py-1 bg-black/90 text-white text-xs font-inter font-semibold tracking-wider">
                                    {product.badge}
                                </div>
                            )}

                            {/* Quick Add Button */}
                            <motion.button
                                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-white text-black font-inter font-semibold text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 hover:bg-black hover:text-white shadow-xl"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ShoppingCart size={14} />
                                QUICK ADD
                            </motion.button>
                        </div>

                        {/* Product Info - Polaroid Style */}
                        <div className="mt-3 px-2">
                            <h3 className={`font-playfair font-semibold text-base md:text-lg ${mood === 'soft-muse' ? 'text-neutral-black' : 'text-white'
                                }`}>
                                {product.name}
                            </h3>
                            <p className={`font-inter text-sm ${mood === 'soft-muse' ? 'text-neutral-black/70' : 'text-white/70'
                                }`}>
                                ${product.price}
                            </p>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
