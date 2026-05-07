import { SectionHeading } from "@/components/shared/section-heading";

export function AboutSection() {
  return (
    <section id="tentang" className="section-padding section-divider">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="Tentang Kami"
          title="Bisnis Supply hadir untuk membantu kebutuhan operasional terasa lebih sederhana dan lebih tertata"
          description="Fokus kami bukan hanya menjual barang, tetapi mempermudah pelanggan memenuhi kebutuhan usaha dengan proses yang jelas dan respons yang cepat."
        />
        <div className="rounded-[2rem] border bg-white/85 p-8 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
          <div className="grid gap-5 text-sm leading-7 text-[var(--muted-foreground)]">
            <p>
              Bisnis Supply melayani kebutuhan supply rutin untuk laundry, UMKM, kantor, cafe kecil, hingga cleaning service yang membutuhkan supplier responsif.
            </p>
            <p>
              Jika barang yang Anda cari belum tersedia, kami bantu sourcing produk yang paling sesuai dengan kebutuhan, budget, dan ritme operasional usaha Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
