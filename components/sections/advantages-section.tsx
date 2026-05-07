import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { advantages } from "@/lib/site";

export function AdvantagesSection() {
  return (
    <section id="keunggulan" className="section-padding section-divider">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Alasan bisnis memilih supplier yang mempermudah kerja, bukan menambah repot"
          description="Manfaat di bawah ini ditulis dari sudut pandang operasional harian agar terasa lebih nyata bagi calon pelanggan."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {advantages.map((item, index) => (
            <Reveal key={item} delay={index * 0.04}>
              <div className="rounded-[1.5rem] border bg-white/90 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-1">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 text-[var(--accent)]" />
                  <p className="text-sm leading-7 text-[var(--muted-foreground)]">{item}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
