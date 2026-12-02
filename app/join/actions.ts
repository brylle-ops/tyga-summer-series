"use server";

import { redirect } from "next/navigation";
import { SINGLET_ENABLED } from "@/lib/features";
import { getCurrentMember, supabaseReady } from "@/lib/session";
import { isGoal, parseSingletInput } from "@/lib/singlet";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

// Each save runs as the member (RLS-checked), so nobody can change someone else's choices.

async function requireMember(next: string) {
  if (!supabaseReady()) return null; // example mode before Supabase is set up: just move on
  const me = await getCurrentMember();
  if (!me) redirect(`/login?next=${encodeURIComponent(next)}`);
  return me;
}

export async function saveGoal(formData: FormData) {
  const me = await requireMember("/join/commit");
  if (me) {
    const goal = String(formData.get("goal") ?? "");
    if (!isGoal(goal)) redirect("/join/commit?error=goal");
    const clean = (v: FormDataEntryValue | null) => String(v ?? "").trim().slice(0, 60);
    const first_name = clean(formData.get("first_name")) || me.profile.first_name;
    const last_name = clean(formData.get("last_name")) || me.profile.last_name;
    if (!first_name || !last_name) redirect("/join/commit?error=name");
    const supabase = await createClient();
    const { error } = await supabase.from("profiles").update({ goal, first_name, last_name }).eq("id", me.profile.id);
    if (error) { console.error("[join] saveGoal:", error.message); redirect("/join/commit?error=save"); }
  }
  redirect("/home");
}

export async function saveSinglet(formData: FormData) {
  if (!SINGLET_ENABLED) redirect("/"); // singlet is off while the series is free to join
  // Keep their picks through sign-in so they land back on the same selection.
  const picks = new URLSearchParams();
  for (const k of ["fit", "colour", "size"]) picks.set(k, String(formData.get(k) ?? "").slice(0, 10));
  const me = await requireMember(`/join/singlet?${picks}`);
  if (me) {
    if (me.registration?.payment_status === "pending") redirect("/join/checkout"); // order already started
    const choice = parseSingletInput(formData);
    if (!choice) redirect("/join/singlet?error=choice");
    // Upsert so a missing registration row can never make the save silently do nothing.
    const { error } = await createAdminClient().from("registrations")
      .upsert({ profile_id: me.profile.id, ...choice, updated_at: new Date().toISOString() }, { onConflict: "profile_id" });
    if (error) { console.error("[join] saveSinglet:", error.message); redirect("/join/singlet?error=save"); }
    // Paid members can still change their singlet; the admin order uses the latest choice.
    if (me.registration?.payment_status === "paid") redirect("/join/confirmed");
  }
  redirect("/join/checkout");
}
