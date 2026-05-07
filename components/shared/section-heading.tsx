type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
  align?: "left" | "center";
  theme?: "default" | "inverse";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "default",
}: SectionHeadingProps) {
  const isInverse = theme === "inverse";

  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <span
          className={
            isInverse
              ? "mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/75"
              : "mb-4 inline-flex rounded-full bg-[var(--secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
          }
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={
          isInverse
            ? "text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            : "text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl"
        }
      >
        {title}
      </h2>
      <p
        className={
          isInverse
            ? "mt-4 text-base leading-7 text-white/75 sm:text-lg"
            : "mt-4 text-base leading-7 text-[var(--muted-foreground)] sm:text-lg"
        }
      >
        {description}
      </p>
    </div>
  );
}
