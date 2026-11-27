import ContactForm from '@/components/ContactForm';
import { STUDIO, TAGS, PROJECTS, STATS, waLink, mailLink } from '@/lib/config';
import Image from 'next/image';
import projectImage from "./image.png";
export default function Home() {
  const p = PROJECTS[0];
  return (
    <>
      <header>
        <div className="wrap mono">
          <span>{STUDIO.name}</span>
          <nav><a href="#work">[ Work ]</a><a href="#approach">[ Approach ]</a><a href="#contact">[ Contact ]</a></nav>
        </div>
      </header>
      <main className="wrap">
        <h1 className="mark">Kora<sup>®</sup></h1>
        <div className="lead">
          <p>Architecture and interiors made for living, shaped around light and local materials.</p>
          <div className="btns">
            <a className="btn fill" href={waLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <a className="btn line" href={mailLink('Project enquiry', '')}>Email us</a>
          </div>
        </div>
        <div className="cols">
          <div className="photo" role="img" aria-label="Project photo placeholder">
            <Image
              className="photo1"
              src={projectImage}
              alt="Project preview"
              width={500}
              height={420}
            />

            <div className="label">{p.name}<br />{p.place}, {p.year}<br />{p.tag}<span className="mono">[ View project ]</span></div>
          </div>
          <div className="stat"><span className="mono">[ Natural light ]</span><b>{STATS[0].n}</b><span>{STATS[0].t}</span></div>
        </div>
        <div className="marq" aria-hidden="true"><div>
          {[0, 1].map((k) => <span key={k}>{TAGS.map((t) => <span key={t}>{t}<i /></span>)}</span>)}
        </div></div>
        <section id="work">
          <h2>Selected work</h2>
          {PROJECTS.map((x) => (
            <div className="row" key={x.name}>
              <strong>{x.name}</strong><span>{x.place}</span><span className="mono">{x.year}</span><span className="mono">{x.area}</span><em>{x.tag}</em>
            </div>
          ))}
        </section>
        <section id="approach">
          <h2>Our approach</h2>
          <p className="about">Designed for light, space and calm. <span>Every home starts with the site, the material and the people who will actually live in it.</span></p>
          <div className="stats" style={{ marginTop: 40 }}>
            {STATS.map((s) => <div key={s.n}><b>{s.n}</b><span className="mono">{s.t}</span></div>)}
          </div>
        </section>
        <section id="contact">
          <h2>Start a project</h2>
          <ContactForm />
        </section>
      </main>
      <footer><div className="wrap mono">{STUDIO.name}, {STUDIO.city} · {STUDIO.email}</div></footer>
    </>
  );
}
