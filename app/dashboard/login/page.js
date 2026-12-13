import { redirect } from "next/navigation";
import { getSession } from "../../../lib/session";
import LoginForm from "./LoginForm";

export default async function Login() {
  if (await getSession()) redirect("/dashboard");
  return (
    <main>
      <section>
        <h2>Dashboard</h2>
        <div className="login"><LoginForm /></div>
      </section>
    </main>
  );
}