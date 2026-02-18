export function formatDateLong(dateISO: string): string {
  const date = new Date(dateISO);
  return new Intl.DateTimeFormat("en-UG", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

export function formatDateMonthDay(dateISO: string): string {
  const date = new Date(dateISO);
  return new Intl.DateTimeFormat("en-UG", {
    month: "short",
    day: "numeric"
  }).format(date);
}
