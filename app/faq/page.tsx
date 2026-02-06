'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqCategories = [
    {
        title: "Orders & Shipping",
        items: [
            { q: "How long does shipping take?", a: "We process orders within 1-2 business days. Domestic shipping typically takes 3-5 business days. International shipping varies by location." },
            { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide. Shipping rates are calculated at checkout." },
            { q: "Can I track my order?", a: "Absolutely. Once your order ships, you will receive a confirmation email with a tracking link." },
        ]
    },
    {
        title: "Product & Care",
        items: [
            { q: "How long do the nails last?", a: "With proper application, ZUVĒ nails can last up to 2 weeks. Use the provided sticky tabs for shorter wear (1-2 days)." },
            { q: "Are they waterproof?", a: "Yes, they are waterproof. However, we recommend avoiding prolonged soaking in hot water to maximize the adhesive's lifespan." },
            { q: "Can I reuse them?", a: "Yes! If you use sticky tabs, reuse is infinite. If using glue, gently buff away residue from the back of the nail to reuse." },
        ]
    },
    {
        title: "Returns & Exchanges",
        items: [
            { q: "What is your return policy?", a: "Due to hygiene reasons, we cannot accept returns on opened nail kits. If your item is defective, please contact us within 14 days." },
            { q: "My sizing is wrong, can I exchange?", a: "We highly recommend using our sizing guide or kit. We generally cannot exchange sizes once the package is opened." },
        ]
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<string | null>(null);

    const toggleFAQ = (id: string) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    return (
        <main className="bg-glamour-beige min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1000px] mx-auto">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-6xl italic text-glamour-dark mb-4">Frequently Asked</h1>
                    <p className="font-sans text-gray-500 text-sm">Answers to your most common curiosities.</p>
                </div>

                <div className="space-y-16">
                    {faqCategories.map((category, catIndex) => (
                        <div key={catIndex}>
                            <h2 className="font-serif text-2xl italic mb-8 border-b border-gray-200 pb-2">{category.title}</h2>
                            <div className="space-y-4">
                                {category.items.map((item, itemIndex) => {
                                    const id = `${catIndex}-${itemIndex}`;
                                    return (
                                        <div key={itemIndex} className="bg-white rounded-sm p-6 shadow-sm">
                                            <button
                                                className="w-full flex justify-between items-center text-left"
                                                onClick={() => toggleFAQ(id)}
                                            >
                                                <h3 className="font-sans font-medium text-glamour-dark">{item.q}</h3>
                                                {openIndex === id ? <Minus size={16} className="text-glamour-gold" /> : <Plus size={16} className="text-glamour-gold" />}
                                            </button>
                                            <motion.div
                                                initial={false}
                                                animate={{ height: openIndex === id ? 'auto' : 0, opacity: openIndex === id ? 1 : 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="font-sans text-gray-500 text-sm leading-relaxed pt-4">
                                                    {item.a}
                                                </p>
                                            </motion.div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
