import { requireAdmin } from "../../lib/session";
import { listReferrals } from "../../lib/store";
import { logout, approve, reject, unpublish, remove } from "./actions";
import { runCheckNow } from "./actions";

export const dynamic = "force-dynamic";

function Btn({ action, id, label, kind }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className={`dbtn ${kind || ""}`}>{label}</button>
    </form>
  );
}

function Card({ r, children }) {
  return (
    <article className="dcard">
      <div className="dhead">
        <b>{r.name}</b>
        <span>{r.designation}, {r.company}{r.relationship ? ` · ${r.relationship}` : ""}{r.at ? ` · ${new Date(r.at).toLocaleDateString("en-GB")}` : ""}</span>
      </div>
      <p>&ldquo;{r.comment}&rdquo;</p>
        {r.moderation && <p className="dmod">AI check: <b>{r.moderation.decision}</b> ({r.moderation.stage}). {r.moderation.reason}</p>}
        {!r.approved && !r.rejected && !r.moderation && r.decideAt && (
          <p className="dmod">Automatic check at {new Date(r.decideAt).toLocaleString("en-GB", { timeZone: "Asia/Colombo" })}</p>
        )}
      <div className="dact">{children}</div>
    </article>
  );
}

export default async function Dashboard() {
  await requireAdmin();
  const all = await listReferrals();
  const pending = all.filter((r) => !r.approved && !r.rejected);
  const live = all.filter((r) => r.approved);
  const rejected = all.filter((r) => r.rejected);
  return (
    <main>
      <section className="dash">
        <div className="dbar">
          <h2>Recommendations</h2>
          <form action={logout}><button type="submit" className="dbtn">Sign out</button></form>
        </div>

        <h3 className="dsec">Waiting for approval ({pending.length})</h3>
        {pending.length === 0 && <p className="empty">Nothing waiting.</p>}
        {pending.map((r) => (
          <Card key={r.id} r={r}>
            <Btn action={approve} id={r.id} label="Approve" kind="ok" />
            <Btn action={reject} id={r.id} label="Reject" kind="bad" />
            <Btn action={runCheckNow} id={r.id} label="Run AI check now" />
          </Card>
        ))}

        <h3 className="dsec">Published ({live.length})</h3>
        {live.length === 0 && <p className="empty">Nothing published yet.</p>}
        {live.map((r) => (
          <Card key={r.id} r={r}>
            <Btn action={unpublish} id={r.id} label="Unpublish" />
            <Btn action={reject} id={r.id} label="Reject" kind="bad" />
          </Card>
        ))}

        <h3 className="dsec">Rejected ({rejected.length})</h3>
        {rejected.length === 0 && <p className="empty">Nothing rejected.</p>}
        {rejected.map((r) => (
          <Card key={r.id} r={r}>
            <Btn action={approve} id={r.id} label="Approve instead" kind="ok" />
            <Btn action={remove} id={r.id} label="Delete forever" kind="bad" />
          </Card>
        ))}
      </section>
    </main>
  );
}