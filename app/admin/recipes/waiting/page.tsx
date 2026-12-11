import Link from "next/link";
import { redirect } from "next/navigation";
import { fetchAll } from "@/lib/paging";
import type { Recipe } from "@/lib/salad";
import { shortName } from "@/lib/series";
import { isStaff, supabaseReady } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

type Row = { profile_id: string; recipe: Recipe; profiles: { first_name: string | null; last_name: string | null } | null };

// Recipes not yet approved, so staff can read them first. Staff only.
export default async function WaitingRecipes() {
  if (!supabaseReady()) return <p style={{ padding: 24 }}>Connect Supabase to see recipes.</p>;
  if (!(await isStaff())) redirect("/login");
  const db = createAdminClient();
  const rows = await fetchAll<Row>((a, b) => db.from("mission_completions")
    .select("profile_id, recipe, profiles(first_name, last_name)")
    .not("recipe", "is", null).eq("status", "pending").order("created_at").order("profile_id").range(a, b) as never);
  return (
    <div className="admin-page">
      <div className="desk book">
        <p><Link prefetch={false} className="link" href="/admin/recipes">‹ Recipe book</Link></p>
        {rows.length === 0 && <p className="sm mute">Nothing waiting.</p>}
        {rows.map((r) => (
          <article key={r.profile_id} className="card">
            <h2>{r.recipe.name}</h2>
            <p className="xs">From {shortName(r.profiles?.first_name ?? null, r.profiles?.last_name ?? null).name}</p>
            <h3>Ingredients</h3><p>{r.recipe.ingredients}</p>
            <h3>Method</h3><p>{r.recipe.method}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
