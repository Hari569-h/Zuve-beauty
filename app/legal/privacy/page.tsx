'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';

export default function Privacy() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[800px] mx-auto">
                <h1 className="font-serif text-3xl md:text-4xl italic text-glamour-dark mb-8">Privacy Policy</h1>
                <div className="prose prose-sm prose-gray max-w-none font-sans">
                    <p>Last updated: October 2024</p>
                    <p>At ZUVE Beauty, we value your privacy and are committed to protecting your personal data. This policy outlines how we collect, use, and safeguard your information.</p>

                    <h3>1. Information We Collect</h3>
                    <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or sign up for our newsletter. This includes name, email address, shipping address, and payment information.</p>

                    <h3>2. How We Use Your Information</h3>
                    <p>We use your information to process transactions, send order updates, and improve your shopping experience. We do not sell your data to third parties.</p>

                    {/* Add more sections as needed */}
                </div>
            </div>

            <Footer />
        </main>
    );
}
