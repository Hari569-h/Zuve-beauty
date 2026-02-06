'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';

export default function SearchPage() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />
            <div className="pt-40 pb-20 px-6 text-center max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl text-glamour-dark mb-12">Search</h1>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full border-b border-gray-200 text-3xl font-serif py-4 focus:outline-none focus:border-glamour-gold text-center"
                        autoFocus
                    />
                </div>
            </div>
            <Footer />
        </main>
    );
}
