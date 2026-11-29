"use client"

import { useRef } from "react"
import Image from "next/image"

import { steps } from "@/lib/content"
import { DESKTOP, gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import bowlBanana from "@/public/img/bowl-banana.webp"
import bowlEscuro from "@/public/img/bowl-escuro.webp"
import bowlVermelhas from "@/public/img/bowl-vermelhas.webp"

const shots = [
  { src: bowlBanana, alt: "Pote de açaí com banana, coco e cacau em tigela branca" },
  { src: bowlEscuro, alt: "Açaí cremoso com morango, amêndoas e frutas vermelhas" },
  { src: bowlVermelhas, alt: "Tigela de madeira com açaí, framboesa, amora e mirtilo" },
]

export function Monte() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: the section pins and the three steps play in place, photo by photo.
      mm.add(DESKTOP, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-step]")
        const frames = gsap.utils.toArray<HTMLElement>("[data-shot]")
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]")

        gsap.set(items.slice(1), { autoAlpha: 0, yPercent: 40 })
        gsap.set(frames.slice(1), { clipPath: "inset(100% 0% 0% 0%)" })
        gsap.set(bars, { scaleX: 0, transformOrigin: "left center" })
        gsap.set(bars[0], { scaleX: 1 })

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: { trigger: ref.current, start: "top top", end: "+=220%", pin: true, scrub: 0.8 },
        })
        for (let i = 1; i < items.length; i++) {
          tl.to(items[i - 1], { autoAlpha: 0, yPercent: -40 })
            .to(frames[i], { clipPath: "inset(0% 0% 0% 0%)" }, "<")
            .fromTo(frames[i].querySelector("img"), { scale: 1.18 }, { scale: 1 }, "<")
            .to(items[i], { autoAlpha: 1, yPercent: 0 }, "<0.25")
            .to(bars[i], { scaleX: 1 }, "<")
        }
        tl.to({}, { duration: 0.4 })
      })

      // Phone and tablet: plain flow, each photo opens from a mask as it arrives.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step-shot]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(12% 8% 12% 8% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true },
            }
          )
        })
      })

      mm.add(MOTION_OK, () => {
        gsap.from("[data-monte-title] > *", {
          yPercent: 105,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-monte-title]", start: "top 85%" },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section ref={ref} id="monte" className="bg-white py-[clamp(5rem,12vw,8rem)] lg:flex lg:h-svh lg:items-center lg:py-0 lg:pt-[72px]">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <h2 data-monte-title className="display mask text-[clamp(2.6rem,6vw,5.2rem)] font-[520] text-ink">
            <span>Monte do seu jeito.</span>
          </h2>

          <ol className="relative mt-12 space-y-16 lg:mt-14 lg:h-[230px] lg:space-y-0">
            {steps.map((step, i) => (
              <li key={step.title} data-step className="lg:absolute lg:inset-x-0 lg:top-0">
                <span className="display text-[1.35rem] font-[500] text-plum">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)] font-[500] text-ink">{step.title}</h3>
                <p className="mt-4 max-w-[36ch] text-[1.1rem] leading-relaxed text-muted-foreground">{step.text}</p>
                <div data-step-shot className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[28px] lg:hidden">
                  <Image
                    src={shots[i].src}
                    alt={shots[i].alt}
                    fill
                    sizes="92vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 hidden gap-2 lg:flex" aria-hidden>
            {steps.map((step) => (
              <span key={step.title} className="h-[3px] w-14 overflow-hidden rounded-full bg-ink/10">
                <span data-bar className="block h-full w-full bg-plum" />
              </span>
            ))}
          </div>
        </div>

        <div className="relative hidden aspect-[4/5] max-h-[calc(100svh-150px)] w-full overflow-hidden rounded-[28px] lg:block">
          {shots.map((shot, i) => (
            <div key={i} data-shot className="absolute inset-0 overflow-hidden">
              <Image
                src={shot.src}
                alt={i === 0 ? shot.alt : ""}
                fill
                sizes="(min-width: 1280px) 620px, 48vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
