import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedEntries } from "@/lib/diary";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Production Diary | Shedding Tears in Times of Drought",
  description:
    "Notes from the studio: sketches, layers and decisions behind the making of the album.",
};

export default async function DiaryPage() {
  const entries = await getPublishedEntries();

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted">
          Studio notes
        </p>

        <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
          Production Diary
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-ink/80">
          A running log from the studio: piano sketches, half-finished ideas and
          the small decisions that slowly turn them into songs.
        </p>
      </header>

      {entries.length === 0 ? (
        <p className="mt-14 rounded-xl border border-dashed border-paper bg-paper/40 px-6 py-10 text-center text-sm text-muted">
          The first entry will appear here soon.
        </p>
      ) : (
        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {entries.map((entry) => (
            <li key={entry.id} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-paper bg-paper/40 transition-colors duration-200 hover:border-ochre focus-within:border-ochre">
                {entry.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element -- plain <img> until real artwork lands
                  <img
                    src={entry.coverImage}
                    alt={entry.title}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                  />
                ) : null}

                <div className="flex flex-1 flex-col gap-3 p-6">
                  <time
                    dateTime={entry.publishedAt?.toISOString()}
                    className="text-xs font-medium uppercase tracking-[0.25em] text-muted"
                  >
                    {formatDate(entry.publishedAt)}
                  </time>

                  <h2 className="font-display text-2xl leading-snug text-ink">
                    <Link
                      href={`/diary/${entry.slug}`}
                      aria-label={`Read the diary entry: ${entry.title}`}
                      className="rounded-sm underline-offset-4 group-hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
                    >
                      {entry.title}
                    </Link>
                  </h2>

                  {entry.excerpt ? (
                    <p className="line-clamp-3 text-sm leading-6 text-ink/75">
                      {entry.excerpt}
                    </p>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
