import { cacheLife } from "next/cache";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "Spotify", href: "#" },
] as const;

/**
 * The copyright year is read from the clock, which Next.js 16 forbids during
 * prerendering. Cache it at build time so the shell stays static.
 */
async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className="border-t border-muted/30 bg-cream">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year} — Album Production Diary</p>

        <ul className="flex items-center gap-4">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-label={link.label}
                className="rounded-sm transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
