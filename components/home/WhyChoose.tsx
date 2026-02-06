'use client';

import { motion } from 'framer-motion';
import { Sparkles, Clock, Repeat } from 'lucide-react';

const benefits = [
    {
        icon: <Sparkles className="w-8 h-8 text-glamour-gold" />,
        title: "Zero Damage",
        description: "Protect your natural nails with our gentle adhesive technology."
    },
    {
        icon: <Clock className="w-8 h-8 text-glamour-gold" />,
        title: "Instant Glamour",
        description: "Salon-quality manicure in under 10 minutes, anywhere."
    },
    {
        icon: <Repeat className="w-8 h-8 text-glamour-gold" />,
        title: "Endlessly Reusable",
        description: "Premium materials designed to be worn again and again."
    }
];

export default function WhyChoose() {
    return (
        <section className="py-24 bg-glamour-beige text-glamour-dark">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-serif text-3xl md:text-4xl italic mb-4">Why Choose ZUVĒ?</h2>
                    <p className="font-sans text-sm tracking-widest uppercase opacity-60">The Sovereign Standard</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center text-center group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="mb-6 p-6 rounded-full bg-white shadow-sm group-hover:shadow-md transition-all duration-500">
                                {benefit.icon}
                            </div>
                            <h3 className="font-serif text-xl mb-3">{benefit.title}</h3>
                            <p className="font-sans text-gray-600 leading-relaxed max-w-xs text-sm">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
