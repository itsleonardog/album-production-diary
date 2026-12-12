import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { getEntryBySlug, getPublishedEntries } from "@/lib/diary";
import { formatDate } from "@/lib/format";

type DiaryEntryPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * The whole page depends on `slug`, and `notFound()` must produce a real 404
 * status for draft or missing entries. Reading `params` outside `<Suspense>`
 * is therefore intentional: the route is allowed to block instead of streaming
 * a shell and then resolving the 404 on the client.
 */
export const instant = false;

export async function generateStaticParams() {
  const entries = await getPublishedEntries();

  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: DiaryEntryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getEntryBySlug(slug);

  if (!entry) {
    return { title: "Entry not found | Production Diary" };
  }

  return {
    title: `${entry.title} | Production Diary`,
    description: entry.excerpt ?? undefined,
  };
}

/**
 * Markdown renderer used for the diary body. react-markdown outputs JSX, so no
 * HTML sanitizer is needed; there is intentionally no syntax highlighting.
 */
const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="mt-12 mb-4 font-display text-2xl leading-snug tracking-tight text-ink">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-3 font-display text-xl leading-snug tracking-tight text-ink">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-5 text-base leading-8 text-ink/85">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-8 text-ink/85">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 text-base leading-8 text-ink/85">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mt-8 border-l-2 border-ochre pl-5 font-display text-lg italic leading-8 text-ink/80">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => {
    const isExternal = typeof href === "string" && /^https?:\/\//i.test(href);

    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="rounded-sm text-ochre underline underline-offset-4 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        {children}
      </a>
    );
  },
  code: ({ className, children }) => {
    const isBlock = typeof className === "string" && className.startsWith("language-");

    if (isBlock) {
      return (
        <code className="font-mono text-[0.9em] text-ink/85">{children}</code>
      );
    }

    return (
      <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-[0.9em] text-ink">
        {children}
      </code>
    );
  },
};

export default async function DiaryEntryPage({ params }: DiaryEntryPageProps) {
  const { slug } = await params;
  const entry = await getEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <Link
        href="/diary"
        className="rounded-sm text-sm text-muted underline-offset-4 hover:text-ochre hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
      >
        ← All entries
      </Link>

      <header className="mt-8">
        <time
          dateTime={entry.publishedAt?.toISOString()}
          className="text-xs font-medium uppercase tracking-[0.3em] text-muted"
        >
          {formatDate(entry.publishedAt)}
        </time>

        <h1 className="mt-4 font-display text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
          {entry.title}
        </h1>
      </header>

      {entry.coverImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> until real artwork lands
        <img
          src={entry.coverImage}
          alt={entry.title}
          className="mt-10 w-full rounded-2xl border border-paper object-cover"
        />
      ) : null}

      <div className="mt-10">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={markdownComponents}
        >
          {entry.content}
        </ReactMarkdown>
      </div>

      {entry.audioSnippet ? (
        <p className="mt-12 flex items-center gap-3 rounded-xl border border-dashed border-ochre/60 bg-paper/50 px-5 py-4 text-sm text-ink/75">
          <span aria-hidden="true" className="text-lg leading-none text-ochre">
            ♪
          </span>
          <span>
            Audio snippet coming soon — Spotify integration in progress.
          </span>
        </p>
      ) : null}
    </article>
  );
}
