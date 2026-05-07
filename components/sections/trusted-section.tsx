import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { trustBarItems } from "@/lib/site";

export function TrustedSection() {
  return (
    <section className="section-padding section-divider py-6 sm:py-8">
      <div className="container-shell">
        <Reveal>
          <div className="glass-panel overflow-hidden rounded-[1.75rem] border px-4 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:px-6">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {trustBarItems.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-2 text-sm font-medium text-[var(--muted-foreground)]"
                >
                  <CheckCircle2 className="size-4 text-[var(--accent)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
