import { BriefcaseBusiness, Building2, Shirt, Sparkles, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { markets } from "@/lib/site";

const icons: LucideIcon[] = [Shirt, Store, Building2, Sparkles, BriefcaseBusiness];

export function MarketSection() {
  return (
    <section className="section-padding section-divider bg-white/50">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Target Market"
          title="Dibuat untuk bisnis yang butuh pengadaan cepat dan mudah dikoordinasikan"
          description="Segmen ini ditampilkan agar pengunjung cepat tahu bahwa layanan Anda memang relevan dengan kebutuhan operasional mereka."
          align="center"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {markets.map((item, index) => {
            const Icon = icons[index];

            return (
              <Card key={item.title} className="glass-panel transition hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-[var(--secondary)] text-[var(--accent)]">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-[var(--muted-foreground)]">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
