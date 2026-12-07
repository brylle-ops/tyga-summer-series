import "server-only";
import { redirect } from "next/navigation";
import { followUps as exampleFollowUps } from "@/lib/mock-data";
import { isStaff, supabaseReady } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadEveryone, seriesDayNow, seriesWeekNow } from "@/lib/series-data";
import { followUpFlags, sessionDaysByWeek, shortName } from "@/lib/series";

/** Stage 2 admin: follow-ups, 3/3 last week, Yard sessions waiting for the roster. */
export async function loadSeriesAdmin() {
  const week = seriesWeekNow();
  if (!supabaseReady()) {
    return { real: false, week: 3, hit3Last: 97, pctHit: 66, pending: [] as { id: number; name: string; day: string }[], followUps: exampleFollowUps, lastSync: "Today 6:42am" };
  }
  if (!(await isStaff())) redirect("/login");
  const db = createAdminClient();
  const { everyone } = await loadEveryone();
  const today = seriesDayNow();
  const hit3Last = everyone.filter((e) => (sessionDaysByWeek(e.checkins).get(week - 1)?.length ?? 0) >= 3).length;
  const followUps = everyone.map((e) => {
    const flags = followUpFlags(e.checkins, today, e.profile.holiday_until ?? null, week);
    const last = e.checkins.filter((c) => c.status !== "rejected" && ["yard", "run", "workout"].includes(c.kind)).map((c) => c.day).sort().at(-1);
    return { name: shortName(e.profile.first_name, e.profile.last_name).name, mobile: e.profile.mobile ?? "", last: last ?? "—",
      week: `${Math.min(3, sessionDaysByWeek(e.checkins).get(week)?.length ?? 0)}/3`, flags, away: Boolean(e.profile.holiday_until && e.profile.holiday_until >= today) };
  }).filter((f) => f.flags.length).sort((a, b) => b.flags.length - a.flags.length);
  const { data: pendingRows } = await db.from("checkins").select("id, day, profiles(first_name, last_name)").eq("status", "pending").order("day");
  const pending = (pendingRows ?? []).map((r) => {
    const p = r.profiles as unknown as { first_name: string | null; last_name: string | null };
    return { id: Number(r.id), day: r.day as string, name: [p?.first_name, p?.last_name].filter(Boolean).join(" ") || "Member" };
  });
  const { data: sync } = await db.from("active_members").select("uploaded_at").order("uploaded_at", { ascending: false }).limit(1);
  const lastSync = sync?.[0]?.uploaded_at
    ? new Date(sync[0].uploaded_at).toLocaleString("en-AU", { weekday: "short", hour: "numeric", minute: "2-digit", timeZone: "Australia/Sydney" }) : "never";
  return { real: true, week, hit3Last, pctHit: everyone.length ? Math.round((hit3Last / everyone.length) * 100) : 0, pending, followUps, lastSync };
}

/** Prizes announced to winners that staff haven't marked as collected yet (null before Supabase is set up). */
export async function loadRewardsToCollect(): Promise<number | null> {
  if (!supabaseReady()) return null;
  if (!(await isStaff())) redirect("/login");
  const { count, error } = await createAdminClient().from("reward_winners")
    .select("*", { count: "exact", head: true }).eq("announced", true).is("collected_at", null);
  if (error) { console.error("[admin collect count]", error.message); return null; }
  return count ?? 0;
}
