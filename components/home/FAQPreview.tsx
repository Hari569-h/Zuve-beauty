'use client';

import { motion } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const faqs = [
    {
        question: "How long do ZUVĒ nails last?",
        answer: "Our Sovereign adhesive technology ensures up to 2 weeks of wear. For temporary wear (1-2 days), use sticky tabs included in your kit."
    },
    {
        question: "Will they damage my natural nails?",
        answer: "Absolutely not. ZUVĒ is designed for zero damage. Proper removal using our soak-off method keeps your natural nails healthy and strong."
    },
    {
        question: "Are they reusable?",
        answer: "Yes. Our premium acrylic material is durable and designed for multiple wears. Simply buff away excess glue residue and they are ready for your next event."
    },
    {
        question: "How do I find my size?",
        answer: "We offer a comprehensive Sizing Guide. You can measure your nails using a soft tape measure or coin method. We also offer sizing kits for 100% accuracy."
    }
];

export default function FAQPreview() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-white text-glamour-dark">
            <div className="max-w-[1000px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row gap-12">
                    <div className="md:w-1/3">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="font-serif text-3xl md:text-4xl italic mb-6">Common Curiosities</h2>
                            <p className="font-sans text-gray-500 text-sm leading-relaxed mb-8">
                                Everything you need to know about the sovereign experience.
                            </p>
                            <Link href="/faq" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest border-b border-glamour-dark pb-1 hover:text-glamour-gold hover:border-glamour-gold transition-colors">
                                View Full FAQ <ArrowRight size={14} />
                            </Link>
                        </motion.div>
                    </div>

                    <div className="md:w-2/3">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                className="border-b border-gray-100"
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <button
                                    className="w-full py-6 flex justify-between items-center text-left hover:text-glamour-gold transition-colors"
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                >
                                    <h3 className="font-serif text-lg">{faq.question}</h3>
                                    {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <p className="font-sans text-gray-500 text-sm leading-relaxed pb-6 pr-8">
                                        {faq.answer}
                                    </p>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
