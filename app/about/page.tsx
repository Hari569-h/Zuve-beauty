'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            {/* Hero */}
            <section className="relative h-[70vh] w-full flex items-center justify-center p-6 text-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1576403062327-02488d55a297?q=80&w=2500"
                        alt="About Zuve"
                        fill
                        className="object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                </div>
                <motion.div
                    className="relative z-10 text-white max-w-3xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="font-sans text-xs tracking-[0.3em] uppercase mb-6 block">The Story</span>
                    <h1 className="font-serif text-5xl md:text-7xl italic leading-tight mb-8">
                        The Dual Nature of <br /> Femininity
                    </h1>
                    <p className="font-sans text-lg md:text-xl font-light opacity-90 leading-relaxed">
                        We believe a woman is never just one thing. She is the soft morning light and the midnight storm. ZUVĒ exists to honor every shade of you.
                    </p>
                </motion.div>
            </section>

            {/* Philosophy */}
            <section className="py-24 px-6 md:px-12 max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-[4/5]">
                    <Image
                        src="https://images.unsplash.com/photo-1546852199-2d8e8c4abdcc?q=80&w=1200"
                        alt="Founder"
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                </div>
                <div>
                    <h2 className="font-serif text-4xl md:text-5xl italic text-glamour-dark mb-8">Sovereign Beauty</h2>
                    <p className="font-sans text-gray-600 leading-relaxed mb-6">
                        ZUVĒ was born from the desire to bring salon-quality artistry into the hands of the modern woman. We were tired of damaging acrylics and time-consuming appointments. We wanted luxury that moved at our pace.
                    </p>
                    <p className="font-sans text-gray-600 leading-relaxed mb-6">
                        Designed in our private studio, every collection is a tribute to the duality within us all. From the "Soft Muse" essentials for the boardroom to the "Dark Siren" statements for the gala, we empower you to switch your style as effortlessly as you switch your mood.
                    </p>
                    <div className="mt-8 border-l-4 border-glamour-gold pl-6">
                        <p className="font-serif italic text-xl text-glamour-dark">
                            "Beauty is not a routine. It is a ritual of self-expression."
                        </p>
                        <span className="block mt-4 font-sans text-xs uppercase tracking-widest text-gray-400">Founder, ZUVE Beauty</span>
                    </div>
                </div>
            </section>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
