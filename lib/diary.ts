import { cacheLife, cacheTag } from "next/cache";
import type { DiaryEntry, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Server-only data access layer for the public production diary.
 *
 * Both readers use the `use cache` directive together with `cacheTag` and
 * `cacheLife`, so they run inside the Cache Components model: the results are
 * part of the prerendered shell and can be invalidated on demand by tag.
 */

/** Fields shown in the public list of entries. */
export type DiaryEntrySummary = Prisma.DiaryEntryGetPayload<{
  select: {
    id: true;
    slug: true;
    title: true;
    excerpt: true;
    publishedAt: true;
    coverImage: true;
    audioSnippet: true;
  };
}>;

/** Full entry, including the markdown body. */
export type DiaryEntryFull = DiaryEntry;

/** Tag shared by every diary cache entry, used for on-demand invalidation. */
export const DIARY_CACHE_TAG = "diary";

function isPublicEntry(entry: DiaryEntry | null): boolean {
  return Boolean(entry && entry.published && entry.publishedAt);
}

/**
 * Published entries, newest first.
 */
export async function getPublishedEntries(): Promise<DiaryEntrySummary[]> {
  "use cache";
  cacheTag(DIARY_CACHE_TAG);
  cacheLife("hours");

  return prisma.diaryEntry.findMany({
    where: { published: true, publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      publishedAt: true,
      coverImage: true,
      audioSnippet: true,
    },
  });
}

/**
 * A single published entry, or `null` when it does not exist or is still a
 * draft. Drafts never leak through this reader, so the detail page can safely
 * translate `null` into a 404.
 */
export async function getEntryBySlug(
  slug: string
): Promise<DiaryEntryFull | null> {
  "use cache";
  cacheTag(DIARY_CACHE_TAG, `${DIARY_CACHE_TAG}:${slug}`);
  cacheLife("days");

  const entry = await prisma.diaryEntry.findUnique({ where: { slug } });

  return isPublicEntry(entry) ? entry : null;
}
