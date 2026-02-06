'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';

export default function Terms() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[800px] mx-auto">
                <h1 className="font-serif text-3xl md:text-4xl italic text-glamour-dark mb-8">Terms of Service</h1>
                <div className="prose prose-sm prose-gray max-w-none font-sans">
                    <p>Last updated: October 2024</p>
                    <p>Welcome to ZUVE Beauty. By accessing or using our website, you agree to be bound by these Terms of Service.</p>

                    <h3>1. Use of Site</h3>
                    <p>You may use our site only for lawful purposes. You agree not to reproduce, duplicate, copy, sell, or exploit any portion of the Service without express written permission by us.</p>

                    <h3>2. Products & Services</h3>
                    <p>Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.</p>
                    {/* Add more sections as needed */}
                </div>
            </div>

            <Footer />
        </main>
    );
}
