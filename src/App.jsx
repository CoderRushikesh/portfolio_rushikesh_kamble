import { useState } from 'react'
import Gallery from './Gallery.jsx'
import { profile, experience, projects, skills, education } from './data.js'

// Picks up every image you drop into src/screenshots/<project>/
const files = import.meta.glob('./screenshots/*/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', { eager: true, import: 'default' })

// Uses the first image found in src/photo/
const photo = Object.values(import.meta.glob('./photo/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', { eager: true, import: 'default' }))[0]

// "02-admin-dashboard.png" becomes the caption "Admin dashboard"
const imagesFor = (folder) =>
  Object.keys(files)
    .filter((path) => path.split('/')[2] === folder)
    .sort()
    .map((path) => {
      const name = path.split('/').pop().replace(/\.\w+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]/g, ' ')
      return { src: files[path], caption: name.charAt(0).toUpperCase() + name.slice(1) }
    })

const Section = ({ id, title, children }) => (
  <section id={id}><h2>{title}</h2>{children}</section>
)
const Tags = ({ items }) => <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>

export default function App() {
  const [open, setOpen] = useState(null)

  return (
    <>
      <nav>
        <a className="logo" href="#home">{profile.name}</a>
        <div>{['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((n) => <a key={n} href={'#' + n.toLowerCase()}>{n}</a>)}</div>
      </nav>

      <main>
        <header id="home" className={photo ? 'hero with-photo' : 'hero'}>
          <div>
          <p className="pill">Open to full-time roles · Relocation and remote</p>
          <h1>Hi, I'm <span>{profile.name}</span></h1>
          <p className="role">{profile.role}</p>
          <p className="muted">{profile.tags}</p>
          <p><a className="btn" href="#projects">View my work</a> <a className="btn ghost" href="#contact">Contact me</a></p>
          </div>
          {photo && <img className="photo" src={photo} alt={profile.name} />}
        </header>

        <Section id="about" title="About"><p className="about">{profile.about}</p></Section>

        <Section id="experience" title="Experience">
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.title}>
                <small>{job.date}</small>
                <h3>{job.title}</h3>
                {job.intro && <p>{job.intro}</p>}
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {projects.map((p) => {
              const images = imagesFor(p.folder)
              return (
                <article className="card" key={p.name}>
                  {images.length
                    ? <button className="cover" onClick={() => setOpen({ title: p.name, images })}><img src={images[0].src} alt={p.name + ' preview'} /></button>
                    : <div className="cover placeholder">{p.name}</div>}
                  <div className="body">
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <Tags items={p.tech} />
                    <div className="actions">
                      <button className="btn ghost" disabled={!images.length} onClick={() => setOpen({ title: p.name, images })}>
                        {images.length ? 'View screenshots' : 'Screenshots coming soon'}
                      </button>
                      <a className="btn" href={p.url} target="_blank" rel="noreferrer">Visit website</a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="card body" key={group}><h3>{group}</h3><Tags items={items} /></div>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="grid">
            {education.map((e) => <div className="card body" key={e.title}><h3>{e.title}</h3><p>{e.place}</p></div>)}
          </div>
        </Section>

        <Section id="contact" title="Let's work together">
          <p>I'm open to full-time roles, relocation and remote work.</p>
          <p>
            <a className="btn" href={'mailto:' + profile.email}>Email me</a>{' '}
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>{' '}
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </p>
          <p className="muted">{profile.email}</p>
        </Section>
      </main>

      <footer className="end">© {new Date().getFullYear()} {profile.name}</footer>
      {open && <Gallery {...open} onClose={() => setOpen(null)} />}
    </>
  )
}
