/** Format integer paisa as Nepali rupees for display. */
export function formatNpr(paisa: number): string {
  const rupees = paisa / 100;
  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: rupees % 1 === 0 ? 0 : 2,
  }).format(rupees);
}

export function formatCount(n: number): string {
  return new Intl.NumberFormat("en-NP").format(n);
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("en-NP", {
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("en-NP", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}
