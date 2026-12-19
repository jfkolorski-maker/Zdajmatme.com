/** Current hour in Warsaw (0–23), whatever the visitor's own time zone. */
export function warsawHour(now: Date = new Date()): number {
  const h = new Intl.DateTimeFormat("pl-PL", { hour: "numeric", hourCycle: "h23", timeZone: "Europe/Warsaw" }).format(now);
  return Number.parseInt(h, 10);
}

/** true outside [from, to) Warsaw time, e.g. from 9 to 20 → 20:00–8:59 is after hours. */
export function isAfterHours(now: Date, from: number, to: number): boolean {
  const h = warsawHour(now);
  return h < from || h >= to;
}
