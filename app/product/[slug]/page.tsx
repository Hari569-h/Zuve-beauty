'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Star, Minus, Plus, ShoppingBag, Truck, RotateCcw } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { PRODUCTS } from '@/lib/data';

const shapes = ["Almond", "Coffin", "Square", "Stiletto"];
const lengths = ["Short", "Medium", "Long", "Extra Long"];

export default function ProductDetail() {
    const params = useParams();
    const slug = params?.slug as string;
    const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0]; // Fallback to first product if not found

    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    // Create a gallery array - duplication for now since we only have 1 image per product in data
    const galleryImages = [
        product.image,
        product.image,
        product.image,
        product.image
    ];

    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Gallery Section */}
                    <div className="lg:w-3/5 space-y-4">
                        <div className="relative aspect-[3/4] md:aspect-[4/3] overflow-hidden bg-glamour-beige w-full">
                            <Image
                                src={galleryImages[selectedImage]}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {galleryImages.map((img, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`relative aspect-square cursor-pointer border ${selectedImage === index ? 'border-glamour-gold' : 'border-transparent hover:border-gray-200'} transition-all`}
                                >
                                    <Image
                                        src={img}
                                        alt={`Thumbnail ${index}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info Section */}
                    <div className="lg:w-2/5 md:sticky md:top-32 h-fit">
                        <div className="mb-6 border-b border-gray-100 pb-6">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-glamour-dark text-white text-[10px] px-2 py-1 uppercase tracking-widest">{product.category}</span>
                                <div className="flex items-center gap-1 text-glamour-gold">
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <span className="text-gray-400 text-xs ml-1">(124 Reviews)</span>
                                </div>
                            </div>
                            <h1 className="font-serif text-3xl md:text-4xl italic text-glamour-dark mb-2">{product.name}</h1>
                            <p className="font-sans text-xl text-gray-900">${product.price}</p>
                        </div>

                        {/* Selectors */}
                        <div className="space-y-6 mb-8">
                            <div>
                                <label className="font-sans text-xs uppercase tracking-widest text-gray-500 block mb-3">Shape</label>
                                <div className="flex flex-wrap gap-2">
                                    {shapes.map((shape) => (
                                        <button key={shape} className="px-4 py-2 border border-gray-200 hover:border-glamour-dark focus:border-glamour-dark text-sm font-sans transition-all">
                                            {shape}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="font-sans text-xs uppercase tracking-widest text-gray-500 block mb-3">Length</label>
                                <div className="flex flex-wrap gap-2">
                                    {lengths.map((len) => (
                                        <button key={len} className="px-4 py-2 border border-gray-200 hover:border-glamour-dark focus:border-glamour-dark text-sm font-sans transition-all">
                                            {len}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Add to Cart */}
                        <div className="flex gap-4 mb-8">
                            <div className="flex items-center border border-gray-200 w-32">
                                <button className="flex-1 py-3 flex justify-center hover:bg-gray-50 text-gray-500" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                                <span className="flex-1 text-center font-sans text-sm">{quantity}</span>
                                <button className="flex-1 py-3 flex justify-center hover:bg-gray-50 text-gray-500" onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
                            </div>
                            <button
                                onClick={() => alert(`Added ${quantity} x ${product.name} to cart! (This is a demo - no actual cart yet)`)}
                                className="flex-1 bg-glamour-dark text-white flex items-center justify-center gap-2 font-sans text-sm tracking-widest uppercase hover:bg-glamour-gold transition-colors"
                            >
                                <ShoppingBag size={18} /> Add to Order
                            </button>
                        </div>

                        {/* Value Props */}
                        <div className="grid grid-cols-2 gap-4 text-xs font-sans text-gray-500 mb-8 p-4 bg-glamour-beige/30">
                            <div className="flex items-center gap-2">
                                <Truck size={16} /> Free Shipping over $100
                            </div>
                            <div className="flex items-center gap-2">
                                <RotateCcw size={16} /> 30-Day Satisfaction Guarantee
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Accordion / Tabs */}
                <div className="mt-24 border-t border-gray-100 pt-16 max-w-4xl mx-auto">
                    <div className="flex justify-center gap-8 md:gap-16 mb-12 border-b border-gray-100 pb-4">
                        {['description', 'how to apply', 'shipping'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`font-serif text-lg md:text-xl italic capitalize pb-4 border-b-2 transition-colors ${activeTab === tab ? 'border-glamour-dark text-glamour-dark' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="font-sans text-gray-600 leading-relaxed text-center"
                    >
                        {activeTab === 'description' && (
                            <div>
                                <p>{product.description}</p>
                                <p className="font-bold mt-4">Details:</p>
                                <ul className="mt-2 text-sm text-gray-500 list-disc list-inside">
                                    {product.details?.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {activeTab === 'how to apply' && (
                            <ol className="text-left list-decimal list-inside space-y-4 inline-block mx-auto">
                                <li>Prep your natural nails using the included buffer and alcohol wipe.</li>
                                <li>Select the correct size for each finger.</li>
                                <li>Apply a small dot of glue to your natural nail and the press-on.</li>
                                <li>Press and hold firmly for 30 seconds.</li>
                                <li>Enjoy your instant manicure.</li>
                            </ol>
                        )}
                        {activeTab === 'shipping' && (
                            <p>
                                We offer free standard shipping on all orders over $100.
                                <br />
                                Standard shipping takes 3-5 business days.
                                <br />
                                Express shipping options are available at checkout.
                            </p>
                        )}
                    </motion.div>
                </div>
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
