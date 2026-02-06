'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export default function Newsletter() {
    return (
        <section className="py-24 bg-glamour-beige border-t border-white">
            <div className="max-w-[600px] mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Mail size={24} className="mx-auto text-glamour-gold mb-6" />
                    <h2 className="font-serif text-3xl md:text-4xl italic mb-3 text-glamour-dark">Join the Inner Circle</h2>
                    <p className="font-sans text-xs tracking-widest uppercase text-gray-500 mb-8">
                        Exclusive Drops • Early Access • Beauty Insights
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 bg-white border border-transparent px-6 py-3 text-sm focus:outline-none focus:border-glamour-gold font-sans placeholder:text-gray-300 transition-colors"
                        />
                        <button type="submit" className="bg-glamour-dark text-white px-8 py-3 font-sans text-xs tracking-widest uppercase hover:bg-glamour-gold transition-colors">
                            Subscribe
                        </button>
                    </form>

                    <p className="font-sans text-[10px] text-gray-400 mt-4">
                        By subscribing, you agree to our Privacy Policy. Zero spam, ever.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
