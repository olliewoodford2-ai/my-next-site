'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const projects = [
  {
    number: '01', name: 'Maison Aurelle', type: 'A fictional maison / Brand world',
    description: 'A study in atmosphere, ritual and the quiet theatre of arrival. A Parisian maison imagined from stone, light and a single object.',
    href: 'https://olliewoodford2-ai.github.io/Maison-Aurelle/',
    image: 'https://olliewoodford2-ai.github.io/Maison-Aurelle/assets/images/storefront.jpg',
    alt: 'The imagined Maison Aurelle storefront at dusk, with pale stone and warmly lit windows',
    className: 'project-slide--aurelle',
  },
  {
    number: '02', name: 'FLYGHT', type: 'A speculative study / Private aviation',
    description: 'A different relationship with distance. An aviation identity study shaped around the private, unhurried hours between here and there.',
    href: 'https://olliewoodford2-ai.github.io/demo-private-aviation-website/',
    image: 'https://olliewoodford2-ai.github.io/demo-private-aviation-website/assets/cabin-interior-sunset.jpg',
    alt: 'An imagined private aircraft cabin facing an expansive sunset beyond the window',
    className: 'project-slide--flyght',
  },
]

export function ProjectFilm() {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const element = root.current
    const rail = track.current
    if (!element || !rail) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const slides = gsap.utils.toArray<HTMLElement>('.project-slide', rail)
      const images = gsap.utils.toArray<HTMLElement>('.project-slide__image img', rail)
      const progress = element.querySelector<HTMLElement>('.project-film__progress i')
      if (slides.length < 2) return

      gsap.set(slides.slice(1), { autoAlpha: 0 })
      const story = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: 'top top',
          end: () => `+=${window.innerHeight * (slides.length + 0.7)}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (trigger) => { element.dataset.storyProgress = trigger.progress.toFixed(3) },
        },
      })

      story.fromTo(images[0], { scale: 1.12, xPercent: -1 }, { scale: 1.02, xPercent: 1, duration: 0.55, ease: 'none' }, 0)
        .fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)
        .fromTo(slides[0].querySelector('.project-slide__copy'), { y: 18, autoAlpha: 1 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: 'none' }, 0.05)
        .to(slides[0].querySelector('.project-slide__copy'), { y: -18, autoAlpha: 0, duration: 0.09, ease: 'none' }, 0.38)
        .to(slides[0], { autoAlpha: 0, duration: 0.16, ease: 'none' }, 0.46)
        .fromTo(slides[1], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ease: 'none' }, 0.46)
        .fromTo(images[1], { scale: 1.14, xPercent: 2 }, { scale: 1, xPercent: -1, duration: 0.54, ease: 'none' }, 0.46)
        .fromTo(slides[1].querySelector('.project-slide__copy'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.22, ease: 'none' }, 0.7)

      return () => { delete element.dataset.storyProgress }
    })

    return () => mm.revert()
  }, { scope: root })

  return (
    <div className="project-film" ref={root} aria-label="Selected work, scroll to move between projects">
      <div className="project-film__track" ref={track}>
        {projects.map((project) => (
          <article className={`project-slide ${project.className}`} key={project.number}>
            <div className="project-slide__image">
              <Image src={project.image} alt={project.alt} fill sizes="100vw" />
            </div>
            <div className="project-slide__shade" aria-hidden="true" />
            <div className="project-slide__topline"><span>DIVINUM / SELECTED STUDY</span><span>{project.number} — 02</span></div>
            <div className="project-slide__copy">
              <p className="project-slide__type">{project.type}</p>
              <h3>{project.name}</h3>
              <p className="project-slide__description">{project.description}</p>
              <a href={project.href} target="_blank" rel="noreferrer">Enter the world <span aria-hidden="true">↗</span></a>
            </div>
            <div className="project-slide__edge" aria-hidden="true"><span>{project.number}</span><i /></div>
          </article>
        ))}
      </div>
      <div className="project-film__progress" aria-hidden="true"><span>01</span><i /><span>02</span></div>
    </div>
  )
}
