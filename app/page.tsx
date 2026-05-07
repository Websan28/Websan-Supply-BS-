import Script from "next/script";

import { AboutSection } from "@/components/sections/about-section";
import { AdvantagesSection } from "@/components/sections/advantages-section";
import { BusinessScenesSection } from "@/components/sections/business-scenes-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketSection } from "@/components/sections/market-section";
import { MetricsSection } from "@/components/sections/metrics-section";
import { ProductsSection } from "@/components/sections/products-section";
import { QuickOrderSection } from "@/components/sections/quick-order-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustedSection } from "@/components/sections/trusted-section";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { companyInfo, siteUrl } from "@/lib/site";

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: companyInfo.name,
    url: siteUrl,
    telephone: companyInfo.whatsappDisplay,
    email: companyInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address,
      addressCountry: "ID",
    },
    areaServed: companyInfo.area,
    openingHours: companyInfo.hours,
    description:
      "Bisnis Supply membantu kebutuhan usaha untuk laundry, UMKM, kantor, cafe kecil, dan cleaning service dengan layanan cepat, fleksibel, dan siap support supply rutin.",
  };

  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <TrustedSection />
        <MetricsSection />
        <AboutSection />
        <QuickOrderSection />
        <ProductsSection />
        <AdvantagesSection />
        <MarketSection />
        <BusinessScenesSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
