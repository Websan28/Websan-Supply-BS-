import Image from "next/image";
import { ArrowRight, BadgeCheck, MapPin, Sparkles, TimerReset } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { companyInfo, heroHighlights, heroStats, microTrustSignals } from "@/lib/site";

export function HeroSection() {
  return (
    <section id="hero" className="section-padding section-divider overflow-hidden pt-10 sm:pt-16">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
        <Reveal className="max-w-2xl">
          <div className="mb-5 flex flex-wrap gap-3">
            <Badge variant="accent">Bisnis Supply siap merespons cepat</Badge>
            <Badge variant="outline">Konsultasi gratis</Badge>
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
            Bisnis Supply membantu kebutuhan usaha Anda tetap jalan tanpa ribet cari banyak vendor
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted-foreground)]">
            Kami membantu laundry, UMKM, kantor, dan kebutuhan operasional lain dengan proses yang cepat, komunikasi yang jelas, dan dukungan supply yang fleksibel dari satu pintu.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton label="Chat WhatsApp Sekarang" size="lg" />
            <Button asChild variant="outline" size="lg">
              <a href="#cara-pesan">
                Konsultasi Gratis
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-[var(--muted-foreground)] sm:grid-cols-3">
            {heroHighlights.map((item) => (
              <div key={item} className="glass-panel flex items-center gap-2 rounded-full border px-4 py-3">
                <BadgeCheck className="size-4 text-[var(--accent)]" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {heroStats.map((item) => (
              <div key={item.label} className="rounded-[1.5rem] border bg-white/90 p-4 shadow-[0_10px_25px_rgba(15,23,42,0.05)]">
                <p className="text-sm text-[var(--muted-foreground)]">{item.label}</p>
                <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {microTrustSignals.map((item) => (
              <Badge key={item} variant="outline" className="bg-white/80">
                {item}
              </Badge>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-[rgba(18,50,74,0.08)] via-transparent to-[rgba(31,111,95,0.10)] blur-3xl" />
          <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[2rem] border bg-white p-3 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
              <Image
                src="/hero-supplier.svg"
                alt="Ilustrasi dashboard operasional supplier dan kebutuhan bisnis"
                width={720}
                height={720}
                priority
                sizes="(max-width: 640px) 100vw, 50vw"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="grid gap-4">
              <div className="rounded-[2rem] border bg-[var(--primary)] p-6 text-white shadow-[0_16px_40px_rgba(18,50,74,0.18)]">
                <Sparkles className="size-6" />
                <p className="mt-6 text-lg font-semibold">Bisnis Supply siap jadi partner operasional</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  Pengadaan kebutuhan usaha dibuat lebih rapi, cepat, dan mudah dikoordinasikan dari awal sampai repeat order.
                </p>
              </div>
              <div className="glass-panel rounded-[2rem] border p-6 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                  <TimerReset className="size-4" />
                  Estimasi fast response
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]">&lt; 15 menit*</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                  Untuk pertanyaan awal, cek kebutuhan, dan konsultasi pembelian.
                </p>
              </div>
              <div className="rounded-[2rem] border bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                  <MapPin className="size-4" />
                  Area layanan
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
                  {companyInfo.area}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
