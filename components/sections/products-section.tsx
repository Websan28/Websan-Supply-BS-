import { ArrowUpRight, Package2 } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { productCategories } from "@/lib/site";

export function ProductsSection() {
  return (
    <section id="produk" className="section-padding section-divider bg-white/50">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Produk & Layanan"
          title="Kategori kebutuhan usaha yang bisa langsung ditanyakan tanpa proses berbelit"
          description="Setiap card dibuat lebih actionable agar user bisa cepat pindah dari lihat-lihat menjadi bertanya dan order."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {productCategories.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <Card className="glass-panel h-full transition hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-[var(--secondary)] text-[var(--primary)]">
                    <Package2 className="size-5" />
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="max-w-[15rem]">{item.title}</CardTitle>
                    <Badge variant="accent">{item.stockBadge}</Badge>
                  </div>
                  <div className="mt-3">
                    <Badge variant="outline" className="bg-white/70">
                      {item.repeatOrderBadge}
                    </Badge>
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--muted-foreground)]">
                    <span className="size-2 rounded-full bg-[var(--accent)]" />
                    WhatsApp quick inquiry tersedia
                  </div>
                  <div className="flex flex-col gap-2">
                    <WhatsAppButton
                      label={item.inquiryLabel}
                      className="w-full"
                      message={item.whatsappMessage}
                    />
                    <a
                      href="#kontak"
                      className="inline-flex items-center justify-center gap-2 rounded-full border bg-white px-4 py-3 text-sm font-semibold text-[var(--primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      Cek detail layanan
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
