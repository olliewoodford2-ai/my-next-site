'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function PageMotion() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const cover = document.querySelector('.cover')
      const image = document.querySelector('.cover-artwork')
      const title = document.querySelector('.cover h1')
      if (cover && image && title) {
        const titleLines = gsap.utils.toArray<HTMLElement>('.cover h1 .title-line > span')
        gsap.fromTo(titleLines, { yPercent: 112 }, {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.14,
          delay: 0.18,
          ease: 'power4.out',
        })
        gsap.timeline({
          scrollTrigger: { trigger: cover, start: 'top top', end: 'bottom top', scrub: 0.65 },
        })
          .to(image, { scale: 1.14, yPercent: 12, ease: 'none' }, 0)
          .to(title, { yPercent: 30, opacity: 0.25, ease: 'none' }, 0)
      }

      document.querySelectorAll<HTMLElement>('[data-copy-drift]').forEach((heading) => {
        gsap.fromTo(heading, { y: 34 }, {
          y: -26,
          ease: 'none',
          scrollTrigger: { trigger: heading.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.7 },
        })
      })
    })
    return () => motion.revert()
  }, { scope: root })

  return <div ref={root} className="page-motion" aria-hidden="true" />
}
