"use client"

import { useRef } from "react"
import Image from "next/image"

import { site } from "@/lib/content"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import cesto from "@/public/img/cesto.webp"

const perks = [
  "Pontos em toda compra no Açaí da Barra",
  "Troca por brindes e descontos",
  "Promoções que saem primeiro no app",
]

// Apple-style glass: one frosted panel over a living photograph, nothing else on the glass.
export function Lovers() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-lovers-bg]",
          { yPercent: -12, scale: 1.1 },
          {
            yPercent: 12,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        )
        gsap.from("[data-glass]", {
          scale: 0.92,
          autoAlpha: 0,
          y: 40,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-glass]", start: "top 80%" },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section ref={ref} id="lovers" className="relative isolate flex min-h-svh items-center overflow-hidden py-24 text-white">
      <div data-lovers-bg className="absolute inset-0 -z-10">
        <Image src={cesto} alt="" fill sizes="100vw" placeholder="blur" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-plum-deep/70 via-plum-deep/55 to-plum-deep/85" />
      </div>

      <div className="wrap flex justify-center">
        <div
          data-glass
          className="w-full max-w-[640px] rounded-[32px] border border-white/20 bg-[rgb(42_10_31/0.32)] p-[clamp(2rem,5vw,3.5rem)] shadow-[0_30px_80px_-20px_rgb(42_10_31/0.55),inset_0_1px_0_rgb(255_255_255/0.35)] backdrop-blur-2xl backdrop-saturate-150"
        >
          <h2 className="display text-[clamp(2.6rem,6vw,4.6rem)] font-[520]">Vem ser Barra Lover.</h2>
          <p className="mt-5 max-w-[40ch] text-[1.1rem] leading-relaxed text-white/85">
            Baixa o app Barra Lovers e cada pote vira ponto. Junta, troca e volta pra montar outro.
          </p>
          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-4 py-4 text-[1.02rem]">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-white" />
                {perk}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={site.appStore} target="_blank" rel="noopener" className="pill pill-light">
              Baixar na App Store
            </a>
            <a href={site.playStore} target="_blank" rel="noopener" className="pill pill-ghost text-white">
              Baixar no Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
