import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-padding">
      <div className="container-shell max-w-2xl rounded-[2rem] border bg-white/90 p-8 text-center shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--muted-foreground)]">
          Link yang Anda buka tidak tersedia. Kembali ke landing page untuk melihat layanan supplier dan menghubungi WhatsApp.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0f2b3f]"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
