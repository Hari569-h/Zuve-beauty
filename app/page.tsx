'use client';

import Navbar from '@/components/global/Navbar';
import Footer from '@/components/global/Footer';
import CinematicHero from '@/components/premium/CinematicHero';
import WhyChoose from '@/components/home/WhyChoose';
import ShopByMood from '@/components/home/ShopByMood';
import BestSellers from '@/components/home/BestSellers';
import SocialGallery from '@/components/home/SocialGallery';
import Testimonials from '@/components/home/Testimonials';
import FAQPreview from '@/components/home/FAQPreview';
import Newsletter from '@/components/home/Newsletter';
import FloatingWhatsApp from '@/components/global/FloatingWhatsApp';

export default function Home() {
  return (
    <main className="bg-glamour-light min-h-screen">
      <Navbar />

      <CinematicHero />

      <WhyChoose />

      <ShopByMood />

      <BestSellers />

      <SocialGallery />

      <Testimonials />

      <FAQPreview />

      <Newsletter />

      <Footer />

      <FloatingWhatsApp />
    </main>
  );
}
