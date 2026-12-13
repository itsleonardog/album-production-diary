type PreOrderProgressProps = {
  paid: number;
  goal: number;
  percentage: number;
};

/**
 * Progress bar for the limited CD run.
 *
 * Pure server component: there is no client state or interaction yet, so it
 * ships no JavaScript and needs no `use client` directive.
 */
export function PreOrderProgress({
  paid,
  goal,
  percentage,
}: PreOrderProgressProps) {
  return (
    <div className="w-full max-w-md">
      <p className="text-base text-ink">
        <span className="font-display text-xl">
          {`${paid} of ${goal} copies reserved`}
        </span>
      </p>

      <div
        role="progressbar"
        aria-valuenow={paid}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-label="Album pre-order progress"
        className="mt-3 h-2.5 w-full overflow-hidden rounded-full border border-muted/30 bg-paper"
      >
        <div
          className="h-full rounded-full bg-ochre transition-[width] duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-muted">
        {paid === 0
          ? "Be among the first. Pre-orders are opening soon."
          : "Every order counts toward the limited CD run."}
      </p>
    </div>
  );
}
