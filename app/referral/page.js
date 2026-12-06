import ReferralForm from "../../components/ReferralForm";
export const metadata = { title: "Add a referral | Senesh Gamage" };
export default function Referral() {
  return (
    <main>
      <section>
        <h2>Add a referral</h2>
        <div className="contact">
          <p>Worked with me? Share a few words about it. Your note will appear on my portfolio once I've had a look.</p>
          <ReferralForm />
        </div>
      </section>
    </main>
  );
}
