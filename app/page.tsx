import { SiteHeader } from '@/components/site/SiteHeader'
import { ProjectFilm } from '@/components/site/ProjectFilm'
import { PageMotion } from '@/components/site/PageMotion'
import Image from 'next/image'

const capabilities = [
  ['01', 'Creative direction', 'A point of view that makes the next move clear.'],
  ['02', 'Identity systems', 'Distinctive visual languages, built to hold together.'],
  ['03', 'Digital experiences', 'Editorial websites and digital worlds shaped around people.'],
  ['04', 'Creative technology', 'Interaction and motion that give an idea a life of its own.'],
]

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <PageMotion />
      <main id="main">
        <section className="cover" id="home" aria-labelledby="cover-title">
          <Image className="cover-artwork" src="/divinum-paper-world.png" alt="" fill priority sizes="100vw" />
          <div className="cover-shade" aria-hidden="true" />
          <div className="cover-topline"><span>Independent creative studio</span><span>London · Everywhere</span></div>
          <div className="cover-copy">
            <p className="eyebrow"><span className="index-mark" aria-hidden="true" /> Ideas, given a material life</p>
            <h1 id="cover-title"><span className="title-line"><span>We make</span></span><span className="title-line"><span><em>digital feel</em></span></span><span className="title-line"><span>like something.</span></span></h1>
            <div className="cover-bottom-copy">
              <p>DIVINUM is an independent creative studio shaping identities and digital experiences for culture-led brands, places and ideas.</p>
              <a className="cover-cta" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="cover-caption"><span>01 / 02</span><span>Folded paper / Light / Space</span><span>Scroll to enter ↓</span></div>
        </section>

        <section className="manifesto section-frame" id="studio" aria-labelledby="manifesto-title" data-index-chapter="studio">
          <div className="section-marker"><span>01 — The studio</span><span>Point of view</span></div>
          <div className="manifesto-grid">
            <h2 id="manifesto-title" data-copy-drift>Make it mean something. <em>Then make it felt.</em></h2>
            <div className="manifesto-copy">
              <p>We bring strategy, identity and technology into one conversation. The result is work with a point of view — made to mean something in the real world, and to keep its shape on screen.</p>
              <p>Small by design, we work closely with the people shaping what comes next.</p>
              <a className="text-link" href="#work">See what that looks like <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="manifesto-note" aria-hidden="true"><span>Form follows feeling.</span><span>DVN—001</span></div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title" data-index-chapter="work">
          <div className="work-intro section-frame">
            <div className="section-marker"><span>02 — Selected work</span><span>Two studies / one practice</span></div>
            <div className="work-heading">
              <h2 id="work-title">Worlds, <em>made tangible.</em></h2>
              <p>Scroll through two self-initiated studies. Each begins with a different feeling, then carries it through image, identity and digital space.</p>
            </div>
          </div>
          <ProjectFilm />
        </section>

        <section className="capabilities section-frame" id="capabilities" aria-labelledby="capabilities-title" data-index-chapter="capabilities">
          <div className="section-marker"><span>03 — Capabilities</span><span>From first thought to final detail</span></div>
          <div className="capabilities-intro">
            <h2 id="capabilities-title" data-copy-drift>One clear idea.<br /><em>Every detail considered.</em></h2>
            <p>We bring the right disciplines together around the problem at hand — and stay close enough to make the work real.</p>
          </div>
          <div className="capability-list">
            {capabilities.map(([number, title, copy]) => <article className="capability" key={number}><span className="capability-number">{number}</span><h3>{title}</h3><p>{copy}</p><span className="capability-arrow" aria-hidden="true">↗</span></article>)}
          </div>
        </section>

        <section className="contact section-frame" id="contact" aria-labelledby="contact-title" data-index-chapter="contact">
          <div className="section-marker"><span>04 — Enquiries</span><span>London / Worldwide</span></div>
          <div className="contact-grid">
            <div><p className="eyebrow">Have something taking shape?</p><h2 id="contact-title" data-copy-drift>Let’s give it<br /><em>a form.</em></h2></div>
            <div className="contact-copy"><p>Tell us a little about what you are building. We will come back with a considered point of view, usually within three working days.</p><a className="contact-email" href="mailto:studio@divinum.studio?subject=New%20project%20enquiry">studio@divinum.studio <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-frame" data-index-chapter="footer">
        <div className="footer-top"><a className="wordmark" href="#home">DIVINUM<span>®</span></a><p>Ideas, given a material life.</p><a href="#contact">Start a conversation <span aria-hidden="true">↗</span></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DIVINUM STUDIO</span><span>Independent / London — Everywhere</span><a href="#home">Back to the beginning ↑</a></div>
      </footer>
    </div>
  )
}
