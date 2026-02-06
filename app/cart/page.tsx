'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import { PRODUCTS } from '@/lib/data';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartPage() {
    // Mock Cart Items
    const cartItems = [PRODUCTS[0], PRODUCTS[1]];

    return (
        <main className="bg-white min-h-screen">
            <Navbar />
            <div className="pt-40 pb-20 px-6 max-w-[1400px] mx-auto">
                <h1 className="font-serif text-4xl text-glamour-dark mb-12 text-center">Your Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Header */}
                        <div className="grid grid-cols-12 text-xs font-sans tracking-widest uppercase text-glamour-grey border-b border-gray-100 pb-4">
                            <div className="col-span-6">Product</div>
                            <div className="col-span-3 text-center">Quantity</div>
                            <div className="col-span-3 text-right">Total</div>
                        </div>

                        {/* Cart Items */}
                        {cartItems.map((item) => (
                            <div key={item.id} className="grid grid-cols-12 items-center border-b border-gray-100 pb-8">
                                <div className="col-span-6 flex gap-6 items-center">
                                    <div className="w-20 h-20 bg-[#FAFAFA] flex items-center justify-center">
                                        <div className="w-12 h-12 bg-white shadow-sm" />
                                    </div>
                                    <div>
                                        <h3 className="font-sans font-bold text-sm text-glamour-dark">{item.name}</h3>
                                        <p className="text-xs text-glamour-grey mt-1">$ {item.price}</p>
                                    </div>
                                </div>
                                <div className="col-span-3 flex justify-center">
                                    <div className="flex items-center border border-gray-200 h-8 px-2">
                                        <button className="px-2 text-glamour-grey"><Minus size={12} /></button>
                                        <span className="w-8 text-center text-xs">1</span>
                                        <button className="px-2 text-glamour-grey"><Plus size={12} /></button>
                                    </div>
                                </div>
                                <div className="col-span-3 flex justify-end items-center gap-6">
                                    <span className="font-sans text-sm font-bold text-glamour-dark">$ {item.price}</span>
                                    <Trash2 size={16} className="text-glamour-grey hover:text-red-500 cursor-pointer" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="bg-[#FAFAFA] p-8 h-fit">
                        <h2 className="font-serif text-2xl text-glamour-dark mb-8">Order Summary</h2>
                        <div className="flex justify-between text-sm mb-4 font-sans text-glamour-dark">
                            <span>Subtotal</span>
                            <span>$ 60.00</span>
                        </div>
                        <div className="flex justify-between text-sm mb-8 font-sans text-glamour-dark">
                            <span>Shipping</span>
                            <span>Calculated at checkout</span>
                        </div>
                        <button className="w-full bg-glamour-dark text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-glamour-gold transition-colors">
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
