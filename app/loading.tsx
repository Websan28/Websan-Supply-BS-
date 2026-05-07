export default function Loading() {
  return (
    <main className="section-padding">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl rounded-[2rem] border bg-white/90 p-8 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
          <div className="h-6 w-40 animate-pulse rounded-full bg-[var(--secondary)]" />
          <div className="mt-6 h-12 w-full animate-pulse rounded-3xl bg-[var(--secondary)]" />
          <div className="mt-4 h-12 w-3/4 animate-pulse rounded-3xl bg-[var(--secondary)]" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="h-28 animate-pulse rounded-[1.5rem] bg-[var(--secondary)]" />
            <div className="h-28 animate-pulse rounded-[1.5rem] bg-[var(--secondary)]" />
            <div className="h-28 animate-pulse rounded-[1.5rem] bg-[var(--secondary)]" />
          </div>
        </div>
      </div>
    </main>
  );
}
