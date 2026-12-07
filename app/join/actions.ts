"use server";

import { redirect } from "next/navigation";
import { getCurrentMember, supabaseReady } from "@/lib/session";
import { isGoal } from "@/lib/goals";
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
