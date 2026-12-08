export const metadata = { title: "Privacy | Senesh Gamage" };
export default function Privacy() {
  return (
    <main>
      <section className="legal">
        <div className="privacy-content">
          <div className="text">
            <h2>Privacy</h2>
            <p>This site does not use analytics, advertising or tracking cookies.</p>
            <p>If you use the contact form, your name, email address and message are emailed to me and used only to reply to you.</p>
            <p>If you submit a recommendation, your name, designation, company, and comment are stored. They appear on this site only after I approve them. You can ask me to change or remove a referral at any time by email.</p>
            <p>The site is hosted on Vercel, which keeps standard server logs. Some icons and images load from third-party services such as Simple Icons and Google Fonts.</p>
          </div>
          <img
            src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f512/512.gif"
            alt="Privacy shield"
            width="320"
            height="320"
          />
        </div>
      </section>
    </main>
  );
}