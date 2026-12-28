// Significant editorial revisions only; do not replace these dates on each build.
export const editorialDates = {
  home: "2026-12-03",
  nlHome: "2026-12-22",
  guideIndex: "2026-12-03",
  policies: "2026-12-03",
  accountDeletion: "2026-10-20",
} as const;

export function formatEditorialDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
