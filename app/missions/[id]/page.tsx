import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icons";
import { Screen, TopNav } from "@/components/ui";
import { unlockLabel, weekRange } from "@/lib/activity";
import ProofInput from "@/components/ProofInput";
import { MAX_PROOF_BYTES, wantsPhoto } from "@/lib/proof";
import { RecipeFields, RecipeNote } from "@/components/Salad";
import { isMissionOpen, isSaladMission } from "@/lib/salad";
import { loadMemberView, requireSeriesMember } from "@/lib/series-data";
import { createAdminClient } from "@/lib/supabase/admin";
import { changeRecipePhoto, completeMission } from "../../series/actions";

// One mission: what to do, how many points, and the Done button when it's open.
export default async function Mission({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; photo?: string }> }) {
  const id = Number((await params).id);
  const { error, photo } = await searchParams;
  if (!Number.isInteger(id)) notFound();
  const me = await requireSeriesMember();
  const v = await loadMemberView(me);
  const m = v.missions.find((x) => x.id === id);
  if (!m) notFound(); // future weeks aren't in the list yet, so they stay hidden until Monday
  const pts = m.points * (m.double ? 2 : 1);
  const open = v.real && isMissionOpen(m.title, m.week, v.week) && !m.done && !m.pending && !m.secret;
  const status = m.done ? "Done" : m.pending ? "Waiting for approval" : m.secret ? "Secret" : !isMissionOpen(m.title, m.week, v.week) && m.week < v.week ? "Closed" : "Open";
  // After sending a recipe, the member can still swap its photo.
  const sent = Boolean(me) && isSaladMission(m.title) && (m.done || m.pending);
  let photoUrl: string | null = null;
  if (sent) {
    const db = createAdminClient();
    const { data: row } = await db.from("mission_completions").select("proof_path").eq("profile_id", me!.id).eq("mission_id", id).maybeSingle();
    if (row?.proof_path) photoUrl = (await db.storage.from("proofs").createSignedUrl(row.proof_path, 3600)).data?.signedUrl ?? null;
  }
  return (
    <Screen tabs className="sand">
      <TopNav title="Mission" back="/missions" />
      <div className="sheet pad">
        <div className="li" style={{ gap: 12, alignItems: "flex-start" }}>
          <span className="ico big"><Icon name={m.secret ? "lock" : m.done ? "check" : "target"} /></span>
          <div className="grow">
            <div className="xs mute">WEEK {m.week} · {weekRange(m.week)}</div>
            <h2 className="disp">{m.title}</h2>
          </div>
          <span className="ptag">+{pts} pts</span>
        </div>
        <p style={{ margin: "14px 0 6px" }}>{m.detail}</p>
        <dl className="reward-facts">
          <dt>Status</dt><dd>{status}{m.double ? " · double points" : ""}</dd>
          <dt>Opens</dt><dd>{unlockLabel(m.week)}, 12:01 am</dd>
          <dt>Closes</dt><dd>{isSaladMission(m.title) ? "Open for the rest of the series" : "Sunday 11:59 pm"}</dd>
        </dl>
        {open && (
          <form action={completeMission} encType="multipart/form-data" className={isSaladMission(m.title) ? "recipe-form" : undefined} style={{ marginTop: 14 }}>
            <input type="hidden" name="mission" value={m.id} />
            {error === "photo" && <p className="notice" role="alert">That photo could not be used. Please attach a PNG, JPG or WebP under 3.5 MB.</p>}
            {error === "recipe" && <p className="notice" role="alert">Please fill in the salad name, ingredients and method.</p>}
            {error === "save" && <p className="notice" role="alert">We couldn&apos;t save your recipe. Please try again.</p>}
            {isSaladMission(m.title) && (
              <RecipeFields />
            )}
            <label className={isSaladMission(m.title) ? "recipe-field" : "sm"} style={{ marginBottom: isSaladMission(m.title) ? 0 : 10, ...(isSaladMission(m.title) ? {} : { display: "block" }) }}>
              Add a photo or screenshot (optional, PNG/JPG/WebP, max 3.5 MB)
              <ProofInput maxBytes={MAX_PROOF_BYTES} maxLabel="3.5 MB" />
              {wantsPhoto(m.title) && <span className="xs mute" style={{ display: "block", marginTop: 4 }}>A photo helps staff verify this one.</span>}
            </label>
            {isSaladMission(m.title) && <RecipeNote />}
            <button className="btn" type="submit">{isSaladMission(m.title) ? "Send my recipe" : "I've done it"} · +{pts} pts</button>
          </form>
        )}
        {m.done && <p className="notice" role="status" style={{ marginTop: 14 }}>Nice one. This mission is complete.</p>}
        {m.pending && <p className="notice" role="status" style={{ marginTop: 14 }}>Sent! Your points will show once staff approve it.</p>}
        {sent && (
          <form action={changeRecipePhoto} encType="multipart/form-data" className="recipe-form" style={{ marginTop: 14 }}>
            <input type="hidden" name="mission" value={m.id} />
            {photo === "saved" && <p className="notice" role="status">Photo saved.</p>}
            {error === "photo" && <p className="notice" role="alert">That photo could not be used. Please try a PNG, JPG or WebP.</p>}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {photoUrl && <img className="recipe-photo" src={photoUrl} alt="Your salad" />}
            <label className="recipe-field">{photoUrl ? "Pick a new photo" : "Add a photo of your salad"}
              <ProofInput maxBytes={MAX_PROOF_BYTES} maxLabel="3.5 MB" required />
            </label>
            <button className="btn" type="submit">{photoUrl ? "Change photo" : "Add photo"}</button>
          </form>
        )}
      </div>
      <Link href="/missions" className="info-link"><span className="grow"><b className="disp sm-d">All missions</b></span><span aria-hidden="true">›</span></Link>
    </Screen>
  );
}
