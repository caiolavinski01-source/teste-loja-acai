"use client"

import { useRef } from "react"
import Image from "next/image"

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import frutos from "@/public/img/frutos.webp"

export function Origem() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // Pinned moment: the photo opens from an inset window to the full screen, then the line rises.
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top top", end: "+=130%", pin: true, scrub: 0.8 },
        })
        tl.fromTo(
          "[data-window]",
          { clipPath: "inset(16% 14% 16% 14% round 32px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 }
        )
          .fromTo("[data-window] img", { scale: 1.25 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
          .fromTo("[data-veil]", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.5)
          .from("[data-origem-line]", { yPercent: 105, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 0.7)
          .to({}, { duration: 0.35 })
      })
    },
    { scope: ref }
  )

  return (
    <section ref={ref} className="relative h-svh overflow-hidden bg-cream">
      <div data-window className="absolute inset-0">
        <Image src={frutos} alt="Frutos de açaí recém-debulhados" fill sizes="100vw" placeholder="blur" className="object-cover" />
        <div data-veil className="absolute inset-0 bg-plum-deep/55" />
      </div>
      <div className="wrap relative flex h-full items-end pb-[clamp(3rem,10vh,6rem)]">
        <h2 className="display text-[clamp(2.6rem,7.5vw,6.8rem)] font-[520] text-white">
          <span className="mask">
            <span data-origem-line>Tudo começa</span>
          </span>
          <span className="mask">
            <span data-origem-line>num fruto roxinho.</span>
          </span>
        </h2>
      </div>
    </section>
  )
}
