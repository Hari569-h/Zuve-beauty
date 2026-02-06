'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                    {/* Contact Info */}
                    <div>
                        <h1 className="font-serif text-4xl md:text-5xl italic text-glamour-dark mb-8">Get in Touch</h1>
                        <p className="font-sans text-gray-600 leading-relaxed mb-12 max-w-md">
                            We are here to assist with sizing, orders, or styling advice. Reach out to our concierge team.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="p-4 bg-glamour-beige rounded-full text-glamour-gold">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl mb-2">Email Us</h3>
                                    <p className="font-sans text-sm text-gray-500 mb-1">concierge@zuvebeauty.com</p>
                                    <p className="font-sans text-[10px] text-gray-400 uppercase tracking-widest">Replies within 24 hours</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="p-4 bg-glamour-beige rounded-full text-glamour-gold">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl mb-2">WhatsApp Support</h3>
                                    <p className="font-sans text-sm text-gray-500 mb-1">+1 (555) 123-4567</p>
                                    <p className="font-sans text-[10px] text-gray-400 uppercase tracking-widest">Mon-Fri, 9am - 6pm EST</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-glamour-beige/20 p-8 md:p-12 rounded-sm border border-gray-100">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="font-sans text-xs uppercase tracking-widest text-gray-500">First Name</label>
                                    <input type="text" className="w-full bg-white border border-gray-200 p-3 focus:outline-none focus:border-glamour-gold font-sans" />
                                </div>
                                <div className="space-y-2">
                                    <label className="font-sans text-xs uppercase tracking-widest text-gray-500">Last Name</label>
                                    <input type="text" className="w-full bg-white border border-gray-200 p-3 focus:outline-none focus:border-glamour-gold font-sans" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="font-sans text-xs uppercase tracking-widest text-gray-500">Email Address</label>
                                <input type="email" className="w-full bg-white border border-gray-200 p-3 focus:outline-none focus:border-glamour-gold font-sans" />
                            </div>

                            <div className="space-y-2">
                                <label className="font-sans text-xs uppercase tracking-widest text-gray-500">Message</label>
                                <textarea rows={5} className="w-full bg-white border border-gray-200 p-3 focus:outline-none focus:border-glamour-gold font-sans"></textarea>
                            </div>

                            <button className="w-full bg-glamour-dark text-white py-4 font-sans text-xs uppercase tracking-widest hover:bg-glamour-gold transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
