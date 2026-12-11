// Late logging: members can add any day of the current week, and have all of Monday to finish off last week.
import { SERIES_WEEKS, weekOfDay, type CheckinKind } from "./series";

/** Set to true to make Yard sessions wait for staff approval again. */
const YARD_NEEDS_APPROVAL = false;

export const checkinStatus = (kind: CheckinKind) => (kind === "yard" && YARD_NEEDS_APPROVAL ? "pending" : "confirmed");

const shift = (day: string, by: number) => new Date(Date.parse(`${day}T00:00:00Z`) + by * 86_400_000).toISOString().slice(0, 10);
const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay(); // 0 = Sunday, 1 = Monday
const inSeries = (day: string) => weekOfDay(day) >= 1 && weekOfDay(day) <= SERIES_WEEKS;

/** Days (YYYY-MM-DD, oldest first) a member can log when it is `today` in Albury. */
export function loggableDays(today: string): string[] {
  const sinceMonday = (weekday(today) + 6) % 7;
  const back = weekday(today) === 1 ? 7 : sinceMonday;
  return Array.from({ length: back + 1 }, (_, i) => shift(today, i - back)).filter(inSeries);
}

/** The "last chance" message for Sunday and Monday, or null on other days. */
export function logReminder(today: string): string | null {
  if (weekday(today) === 0 && inSeries(today)) return "Forgot to log a workout? Add it now. This week closes Monday at 11:59 pm.";
  if (weekday(today) === 1 && inSeries(shift(today, -1))) return "Forgot to log a workout? Now's your chance. Last week closes tonight at 11:59 pm.";
  return null;
}
