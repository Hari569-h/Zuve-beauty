'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function FloatingWhatsApp() {
    return (
        <Link
            href="https://wa.me/1234567890" // Replace with actual number
            target="_blank"
            rel="noopener noreferrer"
        >
            <motion.div
                className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform duration-300"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                title="Chat with us on WhatsApp"
            >
                <MessageCircle size={28} color="white" fill="white" />
            </motion.div>
        </Link>
    );
}
