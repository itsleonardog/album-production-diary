import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";

/**
 * Server-only data access layer for pre-orders.
 *
 * The reader uses the `use cache` directive together with `cacheTag` and
 * `cacheLife`, so the progress bar is part of the prerendered shell and can be
 * invalidated on demand by tag once checkout exists.
 */

/** Tag shared by every orders cache entry, used for on-demand invalidation. */
export const ORDERS_CACHE_TAG = "orders";

/** Default number of copies the limited run aims to reserve. */
const DEFAULT_PREORDER_GOAL = 200;

/** Progress toward the limited CD run. */
export type PreOrderProgress = {
  paid: number;
  goal: number;
  percentage: number;
};

/**
 * Reads the goal from the environment, falling back to the default when the
 * value is missing, not numeric or not positive.
 */
function resolvePreOrderGoal(): number {
  const parsed = Number(process.env.PREORDER_GOAL ?? DEFAULT_PREORDER_GOAL);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_PREORDER_GOAL;
}

/**
 * How many copies are already paid and how far that is toward the goal,
 * expressed as a rounded percentage capped at 100.
 */
export async function getPreOrderProgress(): Promise<PreOrderProgress> {
  "use cache";
  cacheTag(ORDERS_CACHE_TAG);
  cacheLife("minutes");

  const paid = await prisma.order.count({ where: { status: "paid" } });
  const goal = resolvePreOrderGoal();
  const percentage =
    goal > 0 ? Math.min(100, Math.round((paid / goal) * 100)) : 0;

  return { paid, goal, percentage };
}
