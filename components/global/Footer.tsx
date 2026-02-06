'use client';

import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-gray-100 font-sans">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    {/* Brand Col */}
                    <div className="space-y-6">
                        <Link href="/">
                            <img src="https://i.ibb.co/fdq6ckfp/Zuve.jpg" alt="Zuve Beauty" className="h-10 w-auto object-contain" />
                        </Link>
                        <div className="space-y-4 text-xs text-glamour-grey">
                            <div className="flex gap-3">
                                <span className="text-glamour-gold">Location:</span>
                                <p>123 Main Street Chicago,<br />IL 60601 United States</p>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-glamour-gold">Phone:</span>
                                <p>+1 (234) 567 890</p>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-glamour-gold">Email:</span>
                                <p>hello@axels.co</p>
                            </div>
                        </div>
                    </div>

                    {/* Links Cols */}
                    {[
                        { title: 'Products', links: ['Earrings', 'Necklace', 'Bracelet', 'Ring', 'Brooche', "Men's Jewelry"] },
                        { title: 'Company', links: ['About Us', 'Testimonials', 'Best Seller', 'New Arrivals', 'Terms', 'Licenses'] },
                        { title: 'Support', links: ['Size Charts', 'Payment Guide', 'Help Centre', 'Privacy Policy', 'Return Policy', 'FAQs'] },
                    ].map((col, i) => (
                        <div key={i}>
                            <h3 className="font-serif text-lg text-glamour-gold mb-6">{col.title}</h3>
                            <ul className="space-y-4">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-xs text-glamour-grey hover:text-glamour-dark transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 text-xs text-glamour-grey">
                    <div className="flex gap-8 mb-4 md:mb-0">
                        <a href="#" className="hover:text-glamour-dark">Privacy Policy</a>
                        <a href="#" className="hover:text-glamour-dark">Terms & Condition</a>
                        <a href="#" className="hover:text-glamour-dark">Sitemap</a>
                    </div>
                    <div className="flex gap-6">
                        <div className="bg-glamour-gold/20 p-2 rounded-full text-glamour-gold hover:bg-glamour-gold hover:text-white transition-colors cursor-pointer"><Instagram size={16} /></div>
                        <div className="bg-glamour-gold/20 p-2 rounded-full text-glamour-gold hover:bg-glamour-gold hover:text-white transition-colors cursor-pointer"><Facebook size={16} /></div>
                        <div className="bg-glamour-gold/20 p-2 rounded-full text-glamour-gold hover:bg-glamour-gold hover:text-white transition-colors cursor-pointer"><Twitter size={16} /></div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
