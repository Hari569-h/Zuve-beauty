'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import { motion } from 'framer-motion';
import { Minus, Plus, ArrowRight } from 'lucide-react';
import { useState } from 'react';

// Mock Data for "Leaf Tears Earrings" (ZUVĒ: "Golden Leaf Press-ons")
const PRODUCT = {
    name: "Golden Leaf Press-ons",
    price: "79.99",
    description: "Unleash the divine beauty of Angelic Press-ons, a captivating fusion of olive branch symbolism and enchanting Greek mythology. Adorned in intricate details, these nails evoke a sense of grace and heavenly allure. Embrace the celestial elegance of EVE Angelic collection, a mesmerizing tribute to ancient legends.",
    images: [
        "/p1.jpg", // Replace with actual
        "/p2.jpg"
    ]
};

const RELATED_PRODUCTS = [
    { name: "Bronze Plants", price: "79.99", image: "/p3.jpg" },
    { name: "Leaf Tears", price: "79.99", image: "/p4.jpg" },
    { name: "Mermaid Tears", price: "79.99", image: "/p5.jpg" },
    { name: "Diamond Drop", price: "299.99", image: "/p6.jpg" }
];

export default function ProductPage() {
    const [quantity, setQuantity] = useState(1);

    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            {/* Breadcrumb / Top Bar */}
            <div className="pt-32 pb-8 px-6 md:px-12 max-w-[1400px] mx-auto flex justify-between text-xs font-sans tracking-widest text-glamour-dark uppercase border-b border-gray-100 mb-12">
                <div className="flex gap-2">
                    <span className="text-glamour-grey">Home</span> / <span className="text-glamour-grey">Products</span> / <span>Details</span>
                </div>
            </div>

            <section className="px-6 md:px-12 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                {/* Left: Images */}
                <div className="space-y-4">
                    <div className="aspect-square bg-[#FAFAFA] flex items-center justify-center">
                        {/* Main Image Placeholder */}
                        <div className="w-2/3 h-2/3 bg-white shadow-sm flex items-center justify-center">
                            <p className="font-serif italic text-glamour-gold/30">Main Layout Shot</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-square bg-[#FAFAFA]" />
                        <div className="aspect-square bg-[#FAFAFA]" />
                    </div>
                </div>

                {/* Right: Details - Centered Alignment as per screenshot */}
                <div className="flex flex-col justify-center">
                    <h4 className="text-glamour-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
                        Earrings
                    </h4>
                    <h1 className="font-serif text-5xl md:text-6xl text-glamour-dark mb-6">
                        {PRODUCT.name}
                    </h1>
                    <p className="font-serif text-3xl text-glamour-dark mb-8">
                        $ {PRODUCT.price} USD
                    </p>

                    <p className="font-sans text-glamour-grey leading-relaxed text-sm md:text-base mb-12 max-w-lg">
                        {PRODUCT.description}
                    </p>

                    {/* Quantity & Add to Cart */}
                    <div className="flex gap-6 mb-12">
                        <div className="flex items-center border border-gray-200 px-4 h-12">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-glamour-grey hover:text-glamour-dark"><Minus size={14} /></button>
                            <span className="w-12 text-center font-sans text-sm">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="text-glamour-grey hover:text-glamour-dark"><Plus size={14} /></button>
                        </div>
                        <button className="flex-1 bg-glamour-dark text-white font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-glamour-gold transition-colors h-12">
                            Add to Cart
                        </button>
                    </div>

                    <div className="space-y-4 border-t border-gray-100 pt-8">
                        <div className="flex justify-between text-xs font-sans tracking-wide text-glamour-dark cursor-pointer group">
                            <span>Description</span>
                            <Plus size={14} className="group-hover:rotate-45 transition-transform" />
                        </div>
                        <div className="flex justify-between text-xs font-sans tracking-wide text-glamour-dark cursor-pointer group">
                            <span>Additional Information</span>
                            <Plus size={14} className="group-hover:rotate-45 transition-transform" />
                        </div>
                        <div className="flex justify-between text-xs font-sans tracking-wide text-glamour-dark cursor-pointer group">
                            <span>Reviews (0)</span>
                            <Plus size={14} className="group-hover:rotate-45 transition-transform" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            <section className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="font-serif text-4xl text-glamour-dark">Related Products</h2>
                    <button className="flex items-center gap-2 text-xs font-sans font-bold tracking-[0.1em] uppercase hover:text-glamour-gold transition-colors">
                        View More Collections <ArrowRight size={14} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {RELATED_PRODUCTS.map((prod, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-square bg-[#FAFAFA] mb-6 flex items-center justify-center relative overflow-hidden">
                                <div className="w-1/2 h-1/2 bg-white shadow-sm" />
                            </div>
                            <h3 className="text-center font-sans font-bold text-sm text-glamour-dark mb-2">{prod.name} Earrings</h3>
                            <p className="text-center font-sans text-xs text-glamour-grey">$ {prod.price} USD</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter - Dark Section */}
            <section className="bg-[#1A1A1A] py-24 px-6 md:px-12 mt-12">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="font-sans text-glamour-gold text-xs tracking-[0.2em] uppercase mb-4">Newsletter</p>
                        <h2 className="font-serif text-white text-5xl md:text-6xl">Get Monthly Updates</h2>
                    </div>
                    <div className="flex gap-4">
                        <input
                            type="email"
                            placeholder="Enter your email address ..."
                            className="flex-1 bg-transparent border-b border-white/20 py-4 text-white placeholder:text-white/40 font-sans focus:outline-none focus:border-glamour-gold transition-colors"
                        />
                        <button className="bg-glamour-gold text-white px-8 py-4 font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-glamour-dark transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
