import Experience from "../components/Experience";
import ContactForm from "../components/ContactForm";
import ReferralCarousel from "../components/ReferralCarousel";
import { listReferrals } from "../lib/store";
import Photo from "../components/Photo";
import { GitHubIcon } from "../components/Icons";

export const revalidate = 60;

const SKILLS = [
  ["react", "React"], ["typescript", "TypeScript"], ["nodedotjs", "Node.js"], ["postgresql", "PostgreSQL"],
  ["prisma/2b2f5a", "Prisma"], ["docker", "Docker"], ["microsoftazure", "Azure"], ["googlecloud", "Google Cloud"],
  ["prometheus", "Prometheus"], ["grafana", "Grafana"], ["firebase", "Firebase"], ["openjdk/2b2f5a", "Java"],
];

const PROJECTS = [
  { t: "Multi-cloud Incident Management", d: "A production system built at WSO2 that brings alerts from Azure Monitor, GCP Cloud Monitoring, Prometheus, Icinga2 and OpenSearch into one place, with ServiceNow tickets and Twilio escalation.", s: "Azure, GCP, Prometheus, ServiceNow, Twilio" /* , r: "Handles 500+ alerts a day across 5 platforms" (add a real number), github: "https://github.com/..." (only if the code is public) */ },
  { t: "Stellarion", d: "A web platform that makes astronomy easy to learn. Built with my team as a UCSC group project.", s: "React, TypeScript, Node.js, PostgreSQL, Prisma, Firebase", github: "https://github.com/YOUR-USERNAME/stellarion" },
  { t: "GearRent Pro", d: "A desktop app for managing equipment rentals, with a reservation calendar, full record management and PDF reports.", s: "Java, JavaFX, iText", github: "https://github.com/YOUR-USERNAME/gearrent-pro" },
];

async function getReferrals() {
  try {
    const all = await listReferrals();
    return all.filter((r) => r.approved);
  } catch {
    return [];
  }
}

export default async function Home() {
  const refs = await getReferrals();
  return (
    <>
      <div className="wrap">
        <section className="hero">
          <div>
          <div className="hi">Hi! <span aria-hidden="true">✌🏼</span></div>
            <div className="name">my name is <b>Don Lena</b></div>
            <div className="tag">I build reliable cloud and web software.</div>
            <p className="bio">I'm a computer science undergraduate at UCSC and a software engineer with hands-on experience at WSO2. I enjoy full stack development, cloud and DevOps, and turning ideas into working products.</p>
            <div className="actions">
              <a className="btn" href="#contact">GET IN TOUCH</a>
              <a className="btn ghost" href="/cv.pdf" download="Don-Lena-CV.pdf">DOWNLOAD CV</a>
            </div>
          </div>
          <div className="photo">
            <b>DL</b>
            <Photo />
          </div>
        </section>

        <section id="skills">
          <h2>I'm good at this</h2>
          <div className="skills">
            {SKILLS.map(([slug, name]) => (
              <img key={name} src={`https://cdn.simpleicons.org/${slug}`} alt={name} title={name} />
            ))}
          </div>
        </section>

        <section id="work">
          <h2>Things I worked on</h2>
          <div className="cards">
            {PROJECTS.map((p) => (
              <article className="card" key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                {p.r && <div className="result">{p.r}</div>}
                <div className="stack">{p.s}</div>
                {p.github && (
                  <a className="gh" href={p.github} aria-label={`${p.t} on GitHub`}>
                    <GitHubIcon size={26} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>

      <section id="experience" className="grid-full">
        <h2 className="sr">Experience</h2>
        <Experience />
      </section>

      <div className="wrap">
        <section id="referrals">
          <h2>Referrals</h2>
          {refs.length === 0 ? (
            <p className="empty">Kind words from people I've worked with will appear here.</p>
          ) : (
            <ReferralCarousel items={refs} />
          )}
          <div className="actions">
            <a className="btn" href="/referral">ADD A REFERRAL</a>
          </div>
        </section>

        <section id="contact">
          <h2>Contact me</h2>
          <div className="contact">
            <p>Have a question or an idea? I'd love to hear it. Send me a message and let's talk.</p>
            <ContactForm />
          </div>
        </section>
      </div>
    </>
  );
}