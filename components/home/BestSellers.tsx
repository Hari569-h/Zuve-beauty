'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// Placeholder product data
// Placeholder product data (Verified Unsplash URLs)
const products = [
    {
        id: 1,
        name: "Midnight Velour",
        price: "$48.00",
        rating: 5.0,
        image: "/products/velvet-noir.png",
        tag: "Best Seller"
    },
    {
        id: 2,
        name: "Porcelain Gaze",
        price: "$42.00",
        rating: 4.8,
        image: "/products/bare-elegance.png",
        tag: "Trending"
    },
    {
        id: 3,
        name: "Ruby Sovereign",
        price: "$52.00",
        rating: 4.9,
        image: "/products/crimson-kiss.png",
        tag: "Limited"
    },
    {
        id: 4,
        name: "Nude Ethereal",
        price: "$38.00",
        rating: 4.7,
        image: "/products/cupids-blush.png",
        tag: "New Arrival"
    }
];

export default function BestSellers() {
    return (
        <section className="py-24 bg-white text-glamour-dark">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="flex justify-between items-end mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-serif text-3xl md:text-5xl italic mb-2">Most Coveted</h2>
                        <p className="font-sans text-xs tracking-widest uppercase text-gray-400">Curated favorites loved by our community</p>
                    </motion.div>

                    <Link href="/shop" className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest hover:text-glamour-gold transition-colors group">
                        View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {products.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>

                <div className="mt-12 flex md:hidden justify-center">
                    <Link href="/shop" className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-glamour-gold transition-colors">
                        View All <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}

function ProductCard({ product, index }: { product: any, index: number }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            className="group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-glamour-beige mb-4">
                {/* Product Tag */}
                <div className="absolute top-3 left-3 z-20">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] tracking-widest uppercase border border-gray-100">
                        {product.tag}
                    </span>
                </div>

                {/* Image */}
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={`object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
                />

                {/* Quick Add Overlay */}
                <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            alert(`Added ${product.name} to cart! (This is a demo - no actual cart yet)`);
                        }}
                        className="w-full py-3 bg-white text-black font-sans text-xs tracking-widest uppercase hover:bg-glamour-gold hover:text-white transition-colors flex items-center justify-center gap-2"
                    >
                        <ShoppingBag size={14} /> Add to Bag
                    </button>
                </div>
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-serif text-lg mb-1 group-hover:text-glamour-gold transition-colors">{product.name}</h3>
                    <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} className={`${i < Math.floor(product.rating) ? 'text-glamour-gold fill-glamour-gold' : 'text-gray-300'}`} />
                        ))}
                        <span className="text-[10px] text-gray-400 ml-1">({product.rating})</span>
                    </div>
                </div>
                <span className="font-sans text-sm font-medium">{product.price}</span>
            </div>
        </motion.div>
    );
}
