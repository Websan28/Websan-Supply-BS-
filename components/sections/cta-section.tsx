import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

export function CtaSection() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border bg-[linear-gradient(135deg,#0f2233_0%,#12324a_60%,#174b44_100%)] px-6 py-12 text-white shadow-[0_20px_50px_rgba(18,50,74,0.16)] sm:px-10 lg:px-14">
            <SectionHeading
              eyebrow="Konsultasi Gratis"
              title="Bisnis Supply siap membantu kebutuhan usaha Anda dengan proses yang lebih cepat dan lebih jelas"
              description="Konsultasi gratis, bisa tanya dulu tanpa komitmen, dan cocok untuk kebutuhan harian, mendadak, maupun supply rutin."
              theme="inverse"
            />
            <div className="mt-8 flex flex-col items-start gap-4">
              <p className="max-w-2xl text-sm leading-7 text-white/75">
                Jika Anda butuh supplier yang responsif, fleksibel, dan nyaman diajak koordinasi, hubungi Bisnis Supply sekarang melalui WhatsApp untuk cek kebutuhan, stok, dan opsi pengadaan terbaik.
              </p>
              <WhatsAppButton
                label="Hubungi WhatsApp Sekarang"
                size="lg"
                className="bg-white text-[var(--primary)] hover:bg-white/90"
              />
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/75">
                <div className="inline-flex items-center gap-2">
                  <ArrowUpRight className="size-4" />
                  Respon cepat untuk konsultasi dan permintaan barang
                </div>
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4" />
                  Komunikasi jelas untuk kebutuhan operasional bisnis
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
