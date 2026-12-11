import Link from "next/link";
import LogForm from "@/components/LogForm";
import { Screen } from "@/components/ui";
import { dayLabel } from "@/lib/activity";
import { loggableDays, logReminder } from "@/lib/logging";
import { checkinTypes } from "@/lib/mock-data";
import { loadMemberView, requireSeriesMember, seriesDayNow } from "@/lib/series-data";
import { logCheckin } from "../series/actions";

const KINDS = ["yard", "run", "workout", "recovery", "rest"] as const;
const NAME: Record<string, string> = { yard: "Yard session", run: "Run", workout: "Workout", recovery: "Recovery", rest: "Rest day" };
const COUNTED = ["yard", "run", "workout"];
const ERRORS: Record<string, string> = {
  early: "Logging opens when the series starts on Mon 7 Dec.", save: "Couldn't save that. Try again.", kind: "Pick what you did.", closed: "That day is closed for logging.",
};

function doneMessage(done: string): string | null {
  const kinds = done.split(",").filter((k) => (KINDS as readonly string[]).includes(k));
  if (kinds.length === 0) return null;
  const names = kinds.map((k) => NAME[k]).join(", ");
  const parts = [`Logged: ${names}.`];
  if (kinds.filter((k) => COUNTED.includes(k)).length > 1) parts.push("Only one counted session a day earns points.");
  return parts.join(" ");
}

// Daily check-in: tick everything you did, log in one go. Missed days can be added until the week closes.
export default async function Log({ searchParams }: { searchParams: Promise<{ done?: string; error?: string; kind?: string; example?: string; day?: string }> }) {
  const q = await searchParams;
  const v = await loadMemberView(await requireSeriesMember());
  const today = seriesDayNow();
  const days = loggableDays(today);
  const day = q.day && days.includes(q.day) ? q.day : today;
  const isToday = day === today;
  const reminder = logReminder(today);
  const initial = (KINDS as readonly string[]).includes(q.kind ?? "") ? [q.kind as string] : [];
  const message = q.done ? doneMessage(q.done) : null;
  return (
    <Screen tabs bodyStyle={{ gap: 9 }}>
      <div className="eyebrow" style={{ marginTop: 4 }}>{dayLabel(day)}</div>
      <h1 className="h1">{isToday ? "Did you move today?" : "What did you do that day?"}</h1>
      {reminder && <p className="notice">{reminder}</p>}
      {days.length > 1 && (
        <nav className="chips" aria-label="Pick a day">
          {days.map((d) => (
            <Link key={d} href={`/log?day=${d}`} className={`chip ${d === day ? "on" : ""}`} aria-current={d === day ? "date" : undefined}>
              {d === today ? "Today" : dayLabel(d)}
            </Link>
          ))}
        </nav>
      )}
      {message && <p className="notice" role="status">{message}</p>}
      {q.error && ERRORS[q.error] && <p className="notice" role="alert">{ERRORS[q.error]}</p>}
      {q.example && <p className="notice">Example mode. Logging works once the app is connected.</p>}
      <LogForm
        key={day}
        isToday={isToday}
        action={logCheckin}
        initial={initial}
        logged={v.checkins.filter((c) => c.day === day).map((c) => c.kind)}
        options={checkinTypes.map((t, i) => ({ kind: KINDS[i], title: t.title, detail: t.detail, icon: t.icon }))}
      >
        <input type="hidden" name="day" value={day} />
        <div className="li card" style={{ padding: "9px 12px" }}>
          <b className="sm grow">Need workout ideas?</b>
          <Link href="/holiday" className="chip" style={{ padding: "6px 10px" }}>Holiday workouts</Link>
        </div>
        <p className="xs mute" style={{ margin: 0 }}>Forgot a day? Pick it above. Each week stays open until Monday 11:59 pm.</p>
      </LogForm>
    </Screen>
  );
}
