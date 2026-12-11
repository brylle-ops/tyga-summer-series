import Link from "next/link";
import { redirect } from "next/navigation";
import { BookCover, RecipeCard } from "@/components/Salad";
import PrintButton from "@/components/PrintButton";
import { Pill, Wordmark } from "@/components/ui";
import { fetchAll } from "@/lib/paging";
import type { Recipe } from "@/lib/salad";
import { shortName } from "@/lib/series";
import { isStaff, supabaseReady } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

type Row = {
  profile_id: string; recipe: Recipe; status: string; proof_path: string | null;
  profiles: { first_name: string | null; last_name: string | null } | null;
};

// Salad recipe book: approved recipes laid out for "Save as PDF". Staff only.
export default async function Recipes() {
  if (!supabaseReady()) return <p style={{ padding: 24 }}>Connect Supabase to see recipes.</p>;
  if (!(await isStaff())) redirect("/login");
  const db = createAdminClient();
  const rows = await fetchAll<Row>((a, b) => db.from("mission_completions")
    .select("profile_id, recipe, status, proof_path, profiles(first_name, last_name)")
    .not("recipe", "is", null).order("created_at").order("profile_id").range(a, b) as never);
  const approved = rows.filter((r) => r.status === "confirmed");
  const waiting = rows.length - approved.length;
  const photos = new Map<string, string>();
  await Promise.all(approved.filter((r) => r.proof_path).map(async (r) => {
    const { data, error } = await db.storage.from("proofs").createSignedUrl(r.proof_path as string, 3600);
    if (error) console.error("[recipe photo]", error.message);
    else if (data) photos.set(r.profile_id, data.signedUrl);
  }));

  return (
    <div className="admin-page">
      <div className="desk">
        <div className="desk-top no-print">
          <div className="li"><Wordmark short size={26} /><span className="eyebrow" style={{ marginLeft: 10 }}>Recipe book</span></div>
          <div className="li" style={{ gap: 8 }}>
            <Pill>{approved.length} in the book</Pill>
            {approved.length > 0 && <PrintButton />}
          </div>
        </div>
        {waiting > 0 && <p className="notice no-print">{waiting} waiting for approval. <Link prefetch={false} className="link" href="/admin/recipes/waiting">Read them</Link>, then approve in <Link prefetch={false} className="link" href="/admin/missions">Missions</Link>.</p>}
        {approved.length === 0 ? <p className="sm mute">No approved recipes yet.</p> : (
          <div className="book">
            <BookCover />
            {approved.map((r) => (
              <RecipeCard key={r.profile_id} recipe={r.recipe} photo={photos.get(r.profile_id)}
                from={shortName(r.profiles?.first_name ?? null, r.profiles?.last_name ?? null).name} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
