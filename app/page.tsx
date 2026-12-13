import Link from "next/link";
import Image from "next/image";
import { PreOrderProgress } from "@/components/PreOrderProgress";
import { getPublishedEntries } from "@/lib/diary";
import { formatDate } from "@/lib/format";
import { getPreOrderProgress } from "@/lib/orders";

const linkFocus =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-4 focus-visible:ring-offset-cream";

export default async function Home() {
  const entries = await getPublishedEntries();
  const progress = await getPreOrderProgress();
  const latest = entries[0];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <section className="flex flex-col gap-6">
        <p className="text-sm uppercase tracking-wide text-muted">
          Production diary
        </p>

        <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-6xl">
          Shedding Tears in Times of Drought
        </h1>

        <p className="text-xl text-dust">An album in the making.</p>

        <p className="max-w-2xl text-base leading-7 text-ink/80">
          A piano-led record written slowly, one room and one take at a time.
          This production diary collects the sketches, the false starts and the
          small decisions that shape each piece. When the album is ready, a
          limited CD pressing will be available to pre-order here.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/diary"
            className={`inline-flex items-center justify-center rounded-full bg-ochre px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ochre/90 ${linkFocus}`}
          >
            Read the production diary →
          </Link>
          <Link
            href="#pre-order"
            className={`inline-flex items-center justify-center rounded-full border border-ochre px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ochre/10 ${linkFocus}`}
          >
            Pre-order the album
          </Link>
        </div>
      </section>

      <section id="latest" className="mt-16 flex flex-col gap-6">
        <h2 className="font-display text-3xl text-ink">
          Latest from the studio
        </h2>

        {latest ? (
          <article className="rounded-lg border border-muted/30 p-6 transition-colors hover:border-ochre">
            {latest.coverImage ? (
              <Image
                src={latest.coverImage}
                alt=""
                width={960}
                height={540}
                className="mb-5 aspect-video w-full rounded-md object-cover"
              />
            ) : null}

            <p className="text-sm text-muted">
              {formatDate(latest.publishedAt)}
            </p>

            <h3 className="mt-2 font-display text-2xl text-ink">
              <Link
                href={`/diary/${latest.slug}`}
                className={`transition-colors hover:text-ochre ${linkFocus}`}
              >
                {latest.title}
              </Link>
            </h3>

            {latest.excerpt ? (
              <p className="mt-3 text-base leading-7 text-ink/80">
                {latest.excerpt}
              </p>
            ) : null}
          </article>
        ) : (
          <p className="text-base leading-7 text-ink/80">
            The first entry will appear here soon.
          </p>
        )}

        <Link
          href="/diary"
          className={`self-start text-sm font-medium text-ochre hover:underline ${linkFocus}`}
        >
          All entries →
        </Link>
      </section>

      <section id="pre-order" className="mt-16 flex flex-col gap-6">
        <h2 className="font-display text-3xl text-ink">Reserve your copy</h2>

        <p className="max-w-2xl text-base leading-7 text-ink/80">
          A limited CD pressing with a handwritten letter and a print from the
          studio. Pre-orders open soon.
        </p>

        <PreOrderProgress {...progress} />

        <div>
          <span
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-muted px-6 py-3 text-sm font-medium text-ink opacity-60"
          >
            Pre-order coming soon
          </span>
        </div>
      </section>
    </div>
  );
}
