'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Ruler, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const sizingSteps = [
    {
        title: "The Tape Method",
        description: "Place a piece of clear tape across the widest part of your natural nail bed.",
        icon: <Ruler className="w-12 h-12 text-glamour-gold mb-4" />
    },
    {
        title: "Mark the Edges",
        description: "Use a fine-tip pen to mark the edges of your nail on the tape.",
        icon: <CheckCircle className="w-12 h-12 text-glamour-gold mb-4" />
    },
    {
        title: "Measure",
        description: "Remove the tape and measure the distance between the two marks in millimeters using a ruler.",
        icon: <Ruler className="w-12 h-12 text-glamour-gold mb-4 rotate-90" />
    }
];

const sizeChart = [
    { size: "XS", thumb: "14mm", index: "10mm", middle: "11mm", ring: "10mm", pinky: "7mm" },
    { size: "S", thumb: "15mm", index: "11mm", middle: "12mm", ring: "11mm", pinky: "8mm" },
    { size: "M", thumb: "16mm", index: "12mm", middle: "13mm", ring: "12mm", pinky: "9mm" },
    { size: "L", thumb: "18mm", index: "13mm", middle: "14mm", ring: "13mm", pinky: "10mm" },
];

export default function SizingGuide() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h1 className="font-serif text-4xl md:text-6xl italic text-glamour-dark mb-6">Find Your Perfect Fit</h1>
                    <p className="font-sans text-gray-500 text-sm leading-relaxed">
                        A sovereign fit is key to a natural, long-lasting look. Use our guide to measure your nails accurately before ordering.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    {sizingSteps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-glamour-beige/30 p-12 text-center rounded-sm border border-transparent hover:border-glamour-gold/20 transition-colors"
                        >
                            <div className="flex justify-center">{step.icon}</div>
                            <h3 className="font-serif text-2xl mb-4 italic">{step.title}</h3>
                            <p className="font-sans text-sm text-gray-500">{step.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Chart */}
                <div className="max-w-4xl mx-auto mb-24">
                    <h2 className="text-center font-serif text-3xl italic mb-8">Size Chart (mm)</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-center border-collapse">
                            <thead>
                                <tr className="bg-glamour-dark text-white font-sans text-xs uppercase tracking-widest">
                                    <th className="py-4 px-4">Size</th>
                                    <th className="py-4 px-4">Thumb</th>
                                    <th className="py-4 px-4">Index</th>
                                    <th className="py-4 px-4">Middle</th>
                                    <th className="py-4 px-4">Ring</th>
                                    <th className="py-4 px-4">Pinky</th>
                                </tr>
                            </thead>
                            <tbody className="font-sans text-sm text-gray-600">
                                {sizeChart.map((row, i) => (
                                    <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td className="py-4 font-bold">{row.size}</td>
                                        <td className="py-4">{row.thumb}</td>
                                        <td className="py-4">{row.index}</td>
                                        <td className="py-4">{row.middle}</td>
                                        <td className="py-4">{row.ring}</td>
                                        <td className="py-4">{row.pinky}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center bg-glamour-dark text-white p-12 md:p-24 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="font-serif text-3xl md:text-5xl italic mb-6">Need a sizing kit?</h2>
                        <p className="font-sans text-gray-300 mb-8 max-w-lg mx-auto">Skip the measuring. Order a sizing kit for 100% accuracy and try on every shape and length.</p>
                        <button className="bg-white text-black px-8 py-3 font-sans text-xs tracking-widest uppercase hover:bg-glamour-gold hover:text-white transition-colors">
                            Shop Sizing Kit
                        </button>
                    </div>
                </div>
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
