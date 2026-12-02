import Link from "next/link";
import { Pill, Wordmark } from "@/components/ui";
import { SINGLET_ENABLED } from "@/lib/features";
import { joinedLabel, lastSessionLabel } from "@/lib/retention";
import { loadRetention } from "./retention-data";
import { WithPhoto } from "@/components/Avatar";
import { avatarUrls } from "@/lib/avatars";

const SHOW = 25;

// Owner home: retention first. Who has gone quiet, then three big buttons and a short "More" list. Staff only (layout + loader).
export default async function Admin({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const { all } = await searchParams;
  const d = await loadRetention();
  if (!d) return <p style={{ padding: 24 }}>Connect Supabase to see live data.</p>;
  const started = d.week >= 1;
  const rows = all === "1" ? d.rows : d.rows.slice(0, SHOW);
  const photos = await avatarUrls([...rows.map((r) => r.id), ...d.waiting.slice(0, SHOW).map((r) => r.id)]);
  return (
    <div className="admin-page">
      <div className="desk">
        <div className="desk-top">
          <div className="li"><Wordmark short size={26} /><span className="eyebrow" style={{ marginLeft: 10 }}>Owner</span></div>
          <Pill>{started ? `Week ${d.week}` : "Starts Mon 7 Dec"}</Pill>
        </div>

        <div className="pos-grid four" aria-label="Main tools">
          <Link prefetch={false} href="/admin/checkin" className="pos-tile big"><span className="t">Check-in</span></Link>
          <Link prefetch={false} href="/admin/leaderboard" className="pos-tile big"><span className="t">Leaderboard</span></Link>
          <Link prefetch={false} href="/admin/retention" className="pos-tile big"><span className="t">Retention</span></Link>
          {SINGLET_ENABLED && <Link prefetch={false} href="/admin/orders" className="pos-tile big"><span className="t">Orders &amp; shirts</span></Link>}
        </div>

        <section className="needs" aria-labelledby="needs-h">
          <h2 id="needs-h">Needs attention</h2>
          {!started ? (
            <>
              <p className="summary">{d.members} members · {d.waiting.length} signed up, waiting for 7 Dec</p>
              {d.waiting.length === 0 ? <p className="note">No sign-ups yet.</p> : (
                <ul className="quiet">
                  {d.waiting.slice(0, SHOW).map((r) => <li key={r.id}><WithPhoto url={photos.get(r.id)} name={r.name}><b>{r.name}</b></WithPhoto><span>{joinedLabel(r.joined)}</span></li>)}
                </ul>
              )}
              <Link prefetch={false} className="mini ghost" href="/admin/retention">Open Retention</Link>
            </>
          ) : (
            <>
              <p className="summary">{d.members} members · {d.active} active this week · {d.needAttention} need attention</p>
              {d.rows.length === 0 ? <p className="note">Everyone has logged a session in the last 7 days. Nice work.</p> : (
                <ul className="quiet">
                  {rows.map((r) => (
                    <li key={r.id}><WithPhoto url={photos.get(r.id)} name={r.name}><b>{r.name}</b></WithPhoto><span>{lastSessionLabel(r)}</span></li>
                  ))}
                </ul>
              )}
              {all !== "1" && d.rows.length > SHOW && <Link prefetch={false} className="mini ghost" href="/admin?all=1">Show all {d.rows.length}</Link>}
            </>
          )}
        </section>

        <section className="more" aria-labelledby="more-h">
          <h2 id="more-h">More</h2>
          <ul>
            <li><Link prefetch={false} href="/admin/checkin">Yard approvals{d.pending > 0 && <span className="badge">{d.pending}</span>}</Link></li>
            <li><Link prefetch={false} href="/admin/rewards">Rewards</Link></li>
            <li><Link prefetch={false} href="/admin/missions">Mission approvals{d.missionsPending > 0 && <span className="badge">{d.missionsPending}</span>}</Link></li>
            <li><Link prefetch={false} href="/admin/members">Members</Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
