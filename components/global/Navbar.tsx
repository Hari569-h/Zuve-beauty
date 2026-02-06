'use client';

import { Search, ShoppingBag, Menu, User } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
                {/* Logo - Serif and Centered/Left */}
                <div className="flex-1">
                    <Link href="/">
                        <img src="https://i.ibb.co/fdq6ckfp/Zuve.jpg" alt="Zuve Beauty" className="h-12 w-auto object-contain" />
                    </Link>
                </div>

                {/* Desktop Navigation - Centered */}
                <div className="hidden md:flex items-center gap-12">
                    {['Home', 'Shop', 'About', 'Blog', 'Contact'].map((item) => (
                        <Link
                            key={item}
                            href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                            className="text-xs font-sans font-medium tracking-widest text-glamour-dark hover:text-glamour-gold transition-colors uppercase"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                {/* Icons - Right */}
                <div className="flex-1 flex items-center justify-end gap-6 text-glamour-dark">
                    <Link href="/search"><Search size={20} className="cursor-pointer hover:text-glamour-gold transition-colors" /></Link>
                    <Link href="/account"><User size={20} className="cursor-pointer hover:text-glamour-gold transition-colors hidden md:block" /></Link>
                    <Link href="/cart" className="relative cursor-pointer hover:text-glamour-gold transition-colors">
                        <ShoppingBag size={20} />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-glamour-gold text-[8px] text-white">
                            0
                        </span>
                    </Link>
                    <Menu size={20} className="md:hidden cursor-pointer" />
                </div>
            </div>
        </nav>
    );
}
