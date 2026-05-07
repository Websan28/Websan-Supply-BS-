import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { quickOrderSteps } from "@/lib/site";

export function QuickOrderSection() {
  return (
    <section id="cara-pesan" className="section-padding section-divider">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Cara Pemesanan"
          title="Proses order dibuat ringkas agar Anda bisa cepat lanjut ke operasional"
          description="Struktur step ini sengaja dibuat sederhana untuk mengurangi keraguan sebelum chat dan mempercepat keputusan pembelian."
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {quickOrderSteps.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.06}>
              <Card className="glass-panel h-full transition hover:-translate-y-1">
                <CardHeader>
                  <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-sm font-semibold text-white">
                    {item.step}
                  </div>
                  <CardTitle className="mt-4">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-7 text-[var(--muted-foreground)]">{item.description}</p>
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                    <CheckCircle2 className="size-4" />
                    Minim friction, lebih cepat eksekusi
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <WhatsAppButton label="Mulai Order via WhatsApp" size="lg" />
        </div>
      </div>
    </section>
  );
}
