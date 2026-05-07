import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { businessMetrics } from "@/lib/site";

export function MetricsSection() {
  return (
    <section className="section-padding section-divider pt-8">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Business Metrics"
          title="Dirancang untuk kebutuhan operasional yang perlu respons cepat dan ritme supply yang stabil"
          description="Metrik ini membantu pengunjung menangkap nilai bisnis Anda dalam beberapa detik pertama."
          align="center"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {businessMetrics.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05}>
              <div className="glass-panel rounded-[1.75rem] border p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-1">
                <p className="text-2xl font-semibold tracking-tight text-[var(--primary)]">{item.value}</p>
                <p className="mt-3 text-sm font-semibold text-[var(--foreground)]">{item.label}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
