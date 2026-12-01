import Experience from "../components/Experience";
import ContactForm from "../components/ContactForm";
import ReferralCarousel from "../components/ReferralCarousel";
import Reveal from "../components/Reveal";
import Photo from "../components/Photo";
import { GitHubIcon } from "../components/Icons";
import { listReferrals } from "../lib/store";

export const revalidate = 60;

// Sample referrals so you can check the design. Set to false before you go live.
const SHOW_DUMMY = false;
const DUMMY = [
  { id: "d1", name: "Jane Doe", designation: "Engineering Manager", company: "Example Corp", comment: "Don picks things up quickly and delivers clean, reliable work. He made our on-call days much calmer." },
  { id: "d2", name: "John Smith", designation: "Senior Software Engineer", company: "Sample Systems", comment: "A great teammate who explains his ideas clearly and always follows through. I'd gladly work with him again." },
  { id: "d3", name: "Sam Lee", designation: "Team Lead", company: "Demo Labs", comment: "Curious, careful and kind. Don took ownership of a tricky integration and finished it ahead of schedule." },
  { id: "d4", name: "Priya Rao", designation: "Product Owner", company: "Placeholder Inc", comment: "He turns rough ideas into working features fast, and keeps everyone updated along the way." },
  { id: "d5", name: "Alex Kim", designation: "DevOps Engineer", company: "Test Cloud Co", comment: "Strong with cloud tools and monitoring, and always ready to help others learn." },
];

const SKILLS = [
  ["react", "React"], ["typescript", "TypeScript"], ["nodedotjs", "Node.js"], ["postgresql", "PostgreSQL"],
  ["prisma/30355d", "Prisma"], ["docker", "Docker"], ["microsoftazure", "Azure"], ["googlecloud", "Google Cloud"],
  ["prometheus", "Prometheus"], ["grafana", "Grafana"], ["firebase", "Firebase"], ["openjdk/30355d", "Java"],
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
  const list = refs.length ? refs : SHOW_DUMMY ? DUMMY : [];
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
            <Photo />
          </div>
        </section>
      </div>

      <section id="skills" className="band">
        <div className="wrap">
          <h2>I'm good at this</h2>
          <div className="skills">
            {SKILLS.map(([slug, name]) => (
              <img key={name} src={`https://cdn.simpleicons.org/${slug}`} alt={name} title={name} />
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <section id="work">
          <h2>Things I worked on</h2>
          <div className="cards">
            {PROJECTS.map((p) => (
              <Reveal key={p.t}>
                <article className="card">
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
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <section id="experience" className="grid-full">
        <h2 className="sr">Experience</h2>
        <Experience />
      </section>

      <section id="referrals" className="glass-sec">
        <div className="wrap">
          <h2>Referrals</h2>
          {list.length === 0 ? (
            <p className="empty">Kind words from people I've worked with will appear here.</p>
          ) : (
            <ReferralCarousel items={list} />
          )}
          <div className="actions">
            <a className="btn" href="/referral">ADD A REFERRAL</a>
          </div>
        </div>
      </section>

      <div className="wrap">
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