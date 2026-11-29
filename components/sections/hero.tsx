"use client"

import { useRef } from "react"
import Image from "next/image"

import { site } from "@/lib/content"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import heroImg from "@/public/img/hero.webp"

// Layout from the reference: full-bleed photo under a dark veil, one centred serif wordmark, a small sans line under it.
export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from("[data-hero-img]", { scale: 1.14, duration: 2.2 })
          .from("[data-hero-line]", { yPercent: 110, duration: 1.3, stagger: 0.1 }, 0.2)
          .from("[data-hero-fade]", { autoAlpha: 0, y: 16, duration: 1, stagger: 0.08 }, 0.7)

        // Parallax: the photo drifts slower than the page, the words lift away.
        gsap.to("[data-hero-media]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        })
        gsap.to("[data-hero-copy]", {
          yPercent: -24,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "70% top", scrub: true },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section
      id="hero"
      ref={ref}
      className="relative isolate flex h-svh min-h-[560px] items-center justify-center overflow-hidden bg-plum-deep text-white"
    >
      <div data-hero-media className="absolute inset-0 -z-10 will-change-transform">
        <Image
          data-hero-img
          src={heroImg}
          alt="Bowl de açaí com granola, coco e goji sobre um tronco de madeira"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(22_6_16/0.58),rgb(22_6_16/0.8))]" />
      </div>

      <div data-hero-copy className="wrap flex flex-col items-center text-center">
        <h1 className="display text-[clamp(3.6rem,13.5vw,11.5rem)] font-[560]">
          <span className="mask">
            <span data-hero-line>Açaí da Barra</span>
          </span>
        </h1>
        <p data-hero-fade className="mt-5 text-[clamp(1.05rem,1.8vw,1.4rem)] tracking-[-0.01em] text-balance text-white/90">
          Açaí & Sorvete · {site.district}
        </p>
        <div data-hero-fade className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#monte" className="pill pill-light">
            Montar meu pote
          </a>
          <a href={site.instagram} target="_blank" rel="noopener" className="pill pill-ghost text-white">
            Ver o Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
