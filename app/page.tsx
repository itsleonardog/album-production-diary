import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24 sm:py-32">
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted">
        Diario di produzione
      </p>

      <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
        Shedding Tears in Times of Drought
      </h1>

      <p className="mt-6 max-w-xl text-base leading-7 text-ink/80">
        Un diario di produzione per un album intimo, fatto di pianoforte e toni
        caldi: appunti di studio, ascolti e decisioni dietro ogni brano. Segui il
        making of del disco e pre-ordina l&rsquo;album prima dell&rsquo;uscita.
      </p>

      <div className="mt-9">
        <Link
          href="/diary"
          className="inline-flex items-center rounded-full border border-ochre px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ochre/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
        >
          Read the production diary →
        </Link>
      </div>
    </section>
  );
}
