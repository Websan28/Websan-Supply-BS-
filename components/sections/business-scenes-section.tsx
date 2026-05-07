import Image from "next/image";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { businessScenes } from "@/lib/site";

export function BusinessScenesSection() {
  return (
    <section className="section-padding section-divider">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Aktivitas Operasional"
          title="Visual bisnis yang terasa nyata, rapi, dan siap mendukung kebutuhan pelanggan"
          description="Bagian ini membantu halaman terasa seperti bisnis supplier sungguhan, bukan template generik."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {businessScenes.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <Card className="glass-panel overflow-hidden transition hover:-translate-y-1">
                <div className="p-3">
                  <Image
                    src={item.image}
                  alt={item.title}
                  width={640}
                  height={480}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="h-52 w-full rounded-[1.25rem] object-cover"
                  loading="lazy"
                />
                </div>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-[var(--muted-foreground)]">{item.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
