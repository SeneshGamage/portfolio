import ReferralForm from "../../components/ReferralForm";
export const metadata = { title: "Recommend Senesh | Senesh Gamage" };
export default function Recommend() {
  return (
    <main>
      <section className="rec">
        <div className="contact">
          <div>
          <h2>Recommend Me 🤝</h2>
            <p>Worked or studied with me? Share a few words about it. Your recommendation will appear on my portfolio once I've had a look.</p>
          </div>
          <ReferralForm />
        </div>
      </section>
    </main>
  );
}