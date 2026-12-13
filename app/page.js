import Experience from "../components/Experience";
import ContactForm from "../components/ContactForm";
import ReferralCarousel from "../components/ReferralCarousel";
import Reveal from "../components/Reveal";
import Photo from "../components/Photo";
import { GitHubIcon } from "../components/Icons";
import { listReferrals } from "../lib/store";
import { SKILLS, PROJECTS } from "../data/content";

export const revalidate = 60;

async function getReferrals() {
  try {
    const all = await listReferrals();
    return all.filter((r) => r.approved);
  } catch {
    return [];
  }
}

export default async function Home() {
  const list = await getReferrals();
  return (
    <main className="home">
      <div className="wrap">
        <section className="hero">
          <div>
            <div className="hi">Hi! <span aria-hidden="true">✌🏼</span></div>
            <div className="name">my name is <b>Senesh Gamage</b></div>
            <div className="tag">I build reliable cloud and web software.</div>
            <p className="bio">I'm a computer science graduate at UCSC and a software engineer with hands-on experience at Choreo Labs (formerly WSO2). I enjoy full stack development, cloud and DevOps, and turning ideas into working products.</p>
            <div className="actions">
              <a className="btn" href="#contact">GET IN TOUCH</a>
              <a className="btn ghost" href="/Senesh_Gamage_SE.pdf" download="Senesh-Gamage-CV.pdf">DOWNLOAD CV</a>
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
            {SKILLS.map(([slug, name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                <img src={slug.startsWith("/") ? slug : `https://cdn.simpleicons.org/${slug}`} alt={name} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <section id="work">
          <h2>Things I worked (/working) on</h2>
          <div className="cards">
            {PROJECTS.map((p) => (
              <Reveal key={p.t}>
                <article className="card">
                  {p.status === "ongoing" && (
                    <span className="ongoing"><i aria-hidden="true" />Ongoing</span>
                  )}
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  {p.r && <div className="result">{p.r}</div>}
                  <div className="stack">{p.s}</div>
                  {(p.live || p.github) && (
                    <div className="links">
                      {p.live ? <a className="live" href={p.live} target="_blank" rel="noopener noreferrer">LIVE DEMO &nearr;</a> : <span />}
                      {p.github && (
                        <a className="gh" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.t} on GitHub`}>
                          <GitHubIcon size={26} />
                        </a>
                      )}
                    </div>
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

      <section id="recommendations" className="glass-sec">
        <div className="wrap">
          <h2>Recommendations</h2>
          {list.length === 0 ? (
            <p className="empty">Kind words from people I've worked with will appear here.</p>
          ) : (
            <ReferralCarousel items={list} />
          )}
          <div className="actions">
            <a className="btn" href="/recommend">Recommend Me</a>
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
    </main>
  );
}