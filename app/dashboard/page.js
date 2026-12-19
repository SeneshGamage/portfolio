import { requireAdmin } from "../../lib/session";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  await requireAdmin();
  return (
    <main>
      <section className="dash">
        <div className="dbar">
          <h2>Dashboard</h2>
          <form action={logout}><button type="submit" className="dbtn">Sign out</button></form>
        </div>
        <p>You are signed in. Content management will appear here.</p>
      </section>
    </main>
  );
}