"use client"

import { useRef } from "react"

import { site } from "@/lib/content"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

export function Visite() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from("[data-visit-line]", {
          yPercent: 105,
          stagger: 0.1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        })
        gsap.from("[data-visit-fade]", {
          autoAlpha: 0,
          y: 16,
          stagger: 0.08,
          delay: 0.4,
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section ref={ref} id="visite" className="flex min-h-svh items-center bg-plum-deep py-24 text-white">
      <div className="wrap">
        <h2 className="display text-[clamp(3rem,9.5vw,8.5rem)] font-[540]">
          <span className="mask">
            <span data-visit-line>Jd. São Dimas,</span>
          </span>
          <span className="mask">
            <span data-visit-line className="text-white/55">São José dos Campos.</span>
          </span>
        </h2>
        <p data-visit-fade className="mt-8 max-w-[40ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed text-white/75">
          Bate aquela vontade? Passa aqui. Horários, novidades e promoções saem primeiro no nosso Instagram.
        </p>
        <div data-visit-fade className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={site.maps} target="_blank" rel="noopener" className="pill pill-light">
            Abrir no mapa
          </a>
          <a href={site.instagram} target="_blank" rel="noopener" className="pill pill-ghost text-white">
            Seguir @acaidabarra_saodimas
          </a>
        </div>
      </div>
    </section>
  )
}
