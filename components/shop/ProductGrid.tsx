'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import Image from 'next/image';

interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    badge?: 'LAUNCH EDITION' | 'LOW STOCK';
    mood: 'soft-muse' | 'dark-siren';
}

interface ProductGridProps {
    products: Product[];
    mood: 'soft-muse' | 'dark-siren';
}

export default function ProductGrid({ products, mood }: ProductGridProps) {
    const filteredProducts = products.filter((p) => p.mood === mood);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product, index) => (
                <motion.div
                    key={product.id}
                    className="group relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    {/* Product Card */}
                    <div className="relative aspect-[3/4] bg-white/5 backdrop-blur-sm overflow-hidden rounded-sm">
                        {/* Placeholder Image */}
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Badge */}
                        {product.badge && (
                            <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 text-white text-xs font-inter font-semibold tracking-wider">
                                {product.badge}
                            </div>
                        )}

                        {/* Quick Add Button */}
                        <motion.button
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-white text-black font-inter font-semibold text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 hover:bg-black hover:text-white"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ShoppingCart size={14} />
                            ADD TO CART
                        </motion.button>
                    </div>

                    {/* Product Info */}
                    <div className="mt-4 space-y-1">
                        <h3 className={`font-playfair font-semibold text-lg ${mood === 'soft-muse' ? 'text-neutral-black' : 'text-white'
                            }`}>
                            {product.name}
                        </h3>
                        <p className={`font-inter text-sm ${mood === 'soft-muse' ? 'text-neutral-black/70' : 'text-white/70'
                            }`}>
                            ${product.price}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
