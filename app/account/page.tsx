'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';

export default function AccountPage() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />
            <div className="pt-40 pb-20 px-6 max-w-md mx-auto text-center">
                <h1 className="font-serif text-4xl text-glamour-dark mb-12">My Account</h1>
                <form className="space-y-6">
                    <input type="email" placeholder="Email" className="w-full border p-4 text-sm font-sans focus:outline-none focus:border-glamour-gold" />
                    <input type="password" placeholder="Password" className="w-full border p-4 text-sm font-sans focus:outline-none focus:border-glamour-gold" />
                    <button className="w-full bg-glamour-dark text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-glamour-gold transition-colors">
                        Login
                    </button>
                    <p className="text-xs text-glamour-grey">Don't have an account? <span className="underline cursor-pointer">Register</span></p>
                </form>
            </div>
            <Footer />
        </main>
    );
}
