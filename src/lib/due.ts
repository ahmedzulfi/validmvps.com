/**
 * When a promised answer is really due. The clock starts when the request is
 * sent, or when replies start again if they are paused.
 */
export function dueDate(hours: number, repliesFrom: string | null, now = new Date()): Date {
  const start = repliesFrom ? new Date(`${repliesFrom}T12:00:00Z`) : now;
  return new Date(Math.max(+start, +now) + hours * 3_600_000);
}

export function isPaused(repliesFrom: string | null, now = new Date()): boolean {
  return !!repliesFrom && +new Date(`${repliesFrom}T12:00:00Z`) > +now;
}

/** "Thursday 7 January", in the visitor's own time zone. */
export function dayName(date: Date, timeZone?: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday")} ${get("day")} ${get("month")}`;
}
