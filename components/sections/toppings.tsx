"use client"

import { useRef } from "react"
import Image from "next/image"

import { toppings } from "@/lib/content"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import bowlAzul from "@/public/img/bowl-azul.webp"
import bowlKiwi from "@/public/img/bowl-kiwi.webp"

export function Toppings() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from("[data-topping]", {
          yPercent: 105,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-list]", start: "top 80%", end: "bottom 60%", scrub: 0.6 },
        })
        // Two photos at two speeds: depth without moving any text.
        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = Number(el.dataset.speed)
          gsap.fromTo(
            el,
            { yPercent: speed },
            {
              yPercent: -speed,
              ease: "none",
              scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
            }
          )
        })
      })
    },
    { scope: ref }
  )

  return (
    <section ref={ref} id="toppings" className="overflow-hidden py-[clamp(6rem,14vw,11rem)]">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <h2 className="display text-[clamp(2.6rem,6vw,5.2rem)] font-[520] text-ink">Toppings sem dó.</h2>
          <p className="mt-6 max-w-[38ch] text-[1.1rem] leading-relaxed text-muted-foreground">
            Fruta fresquinha, crocância e aquela calda que escorre. Alguns dos que você encontra no balcão:
          </p>
          <ul data-list className="mt-10 flex flex-wrap gap-x-[0.45em] gap-y-1 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight">
            {toppings.map((t, i) => (
              <li key={t} className="mask">
                <span data-topping className="display font-[440] text-ink">
                  {t}
                  {i < toppings.length - 1 && <span className="text-plum/40"> ·</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[clamp(26rem,60vw,40rem)]">
          <div data-speed="10" className="absolute top-0 right-0 aspect-[4/5] w-[68%] overflow-hidden rounded-[28px]">
            <Image
              src={bowlKiwi}
              alt="Açaí com kiwi, banana, morango, mirtilo e manga, ao lado de nozes"
              fill
              sizes="(min-width: 1024px) 32vw, 62vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div data-speed="-14" className="absolute bottom-0 left-0 aspect-square w-[52%] overflow-hidden rounded-[28px] ring-8 ring-cream">
            <Image
              src={bowlAzul}
              alt="Tigela azul de açaí com morango, banana e granola"
              fill
              sizes="(min-width: 1024px) 24vw, 48vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
