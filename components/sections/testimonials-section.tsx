import { Quote } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { testimonials } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="section-padding section-divider">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Testimoni"
          title="Dipilih karena membantu operasional berjalan lebih rapi dan cepat"
          description="Testimoni dibuat singkat dan operasional-focused agar calon pelanggan langsung menangkap manfaat utamanya."
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.05}>
              <Card className="glass-panel h-full transition hover:-translate-y-1">
                <CardHeader>
                  <Quote className="mb-4 size-8 text-[var(--accent)]" />
                  <CardDescription className="text-base leading-7 text-[var(--foreground)]">
                    &ldquo;{item.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-base">{item.name}</CardTitle>
                  <p className="mt-2 text-sm text-[var(--muted-foreground)]">{item.business}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
