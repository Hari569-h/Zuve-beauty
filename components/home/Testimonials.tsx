'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
    {
        name: "Sophia Laurent",
        role: "Lifestyle Aesthetic Buyer",
        quote: "I've never felt so confident. The transition from day to night with these nails is seamless. They feel like a natural extension of my style.",
        rating: 5,
        image: "/products/cupids-blush.png"
    },
    {
        name: "Amara Chen",
        role: "Luxury Minimalist",
        quote: "Finally, a press-on brand that understands true elegance. Zero damage, zero hassle, purely sovereign beauty.",
        rating: 5,
        image: "/products/desert-rose.png"
    },
    {
        name: "Isabella Monroe",
        role: "Occasion Buyer",
        quote: "Wore the Dark Siren collection to my gala. The compliments were endless. Absolutely stunning finish and durability.",
        rating: 5,
        image: "/products/velvet-noir.png"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-glamour-dark text-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Quote className="mx-auto text-glamour-gold/50 w-12 h-12 mb-6" />
                    </motion.div>
                    <h2 className="font-serif text-3xl md:text-5xl italic mb-4">Sovereign Voices</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-sm hover:bg-white/10 transition-colors duration-300"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="flex gap-1 mb-6 text-glamour-gold">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>

                            <p className="font-sans text-gray-300 font-light text-lg mb-8 leading-relaxed italic">
                                "{t.quote}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg">{t.name}</h4>
                                    <p className="font-sans text-[10px] tracking-widest uppercase text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
