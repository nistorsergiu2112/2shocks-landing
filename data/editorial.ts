// Significant editorial revisions only; do not replace these dates on each build.
export const editorialDates = {
  home: "2026-12-30",
  nlHome: "2026-12-30",
  guideIndex: "2026-12-30",
  policies: "2026-12-30",
  accountDeletion: "2026-10-20",
} as const;

export function formatEditorialDate(date: string, locale = "en-GB") {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
