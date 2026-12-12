/**
 * Formatting helpers shared by the public pages.
 */

/**
 * Formats a date for display, e.g. "12 December 2026".
 *
 * The formatter is pinned to UTC on purpose: database timestamps are stored in
 * UTC and we do not want the rendered copy to shift with the reader's
 * timezone. Intl handles the actual formatting.
 */
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: Date | null): string {
  if (!date) {
    return "";
  }

  return dateFormatter.format(date);
}
