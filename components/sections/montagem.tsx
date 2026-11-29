"use client"

import { useRef } from "react"
import Image, { type StaticImageData } from "next/image"

import { gsap, useGSAP } from "@/lib/gsap"
import banana from "@/public/img/montagem/banana.webp"
import bananaRodela from "@/public/img/montagem/banana-rodela.webp"
import copo from "@/public/img/montagem/copo.webp"
import granola from "@/public/img/montagem/granola.webp"
import granolaPedaco from "@/public/img/montagem/granola-1.webp"
import granolaMigalha from "@/public/img/montagem/granola-2.webp"
import morango from "@/public/img/montagem/morango.webp"

/*
  Second fold: product presentation, one short pinned scrub timeline.
  Start: the cup stands complete in the centre (morango, banana, granola on the açaí) and a thin thread of
  condensed milk comes down from the top and just touches the tip of the swirl.
  Scroll: the thread sways and thins; morango, banana and granola lift out of the cup and float around it,
  each name drawing in as its topping lands. The cup never moves.
  The markup is the FINAL composition, so reduced motion and no-JS show the finished frame.
*/

// ---------- condensed-milk thread (SVG units 200 x 1000, stretched over its box) ----------

const FIO_W = 200
const FIO_H = 1000

function smooth(points: [number, number][]) {
  // Catmull-Rom through the points as cubic Béziers; same command count for every shape, so GSAP can tween "d".
  let d = ""
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(i + 2, points.length - 1)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(2)} ${c1[1].toFixed(1)} ${c2[0].toFixed(2)} ${c2[1].toFixed(1)} ${p2[0].toFixed(2)} ${p2[1].toFixed(1)}`
  }
  return d
}

// A pour: wide where it enters at the top, a fine thread of varying width, a slight swell where it meets the açaí.
// The sway fades to zero at the bottom, so the contact point on the tip never moves.
function thread(seed: number, thin: number) {
  const steps = 20
  const left: [number, number][] = []
  const right: [number, number][] = []
  const shine: [number, number][] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = -60 + (FIO_H + 60) * t
    const funnel = 60 * Math.pow(1 - Math.min(t / 0.38, 1), 2.4)
    const body = (3.4 + 1.1 * Math.sin(t * 9 + seed * 2.3)) * thin
    const swell = 2.2 * Math.pow(Math.max(0, (t - 0.9) / 0.1), 2)
    const hw = funnel + body + swell
    const cx = FIO_W / 2 + Math.sin(t * 3.4 + seed) * 7 * (1 - t) * Math.min(t / 0.15, 1)
    left.push([cx - hw, y])
    right.push([cx + hw, y])
    shine.push([cx - hw * 0.45, y])
  }
  const up = [...right].reverse()
  return {
    body: `M${left[0][0].toFixed(2)} ${left[0][1]}${smooth(left)} L${up[0][0].toFixed(2)} ${up[0][1]}${smooth(up)} Z`,
    shine: `M${shine[3][0].toFixed(2)} ${shine[3][1].toFixed(1)}${smooth(shine.slice(3))}`,
  }
}

// rest → mid-scroll sway → end of scroll, a finer thread
const FIO = [thread(0.4, 1), thread(1.9, 1.08), thread(3.1, 0.72)]

// ---------- toppings ----------

type Piece = {
  id: string
  src: StaticImageData
  alt: string
  place: string // final floating position + size (section %, mobile first)
  tilt: number // resting angle, on an inner layer GSAP never touches
  depth: "back" | "front"
  anchor: string // where it sits on the finished cup (percent of the cup box)
  anchorRot: number
  lift: { x: number; y: number } // the little pull out of the cup, as a fraction of the stage
  at: number // when it lets go (timeline seconds)
  drift: { x: number; y: number; r: number } // slow float at the end, px and deg
  label?: { text: string; className: string }
  sizes: string
}

const LABEL_SIDE = "top-full right-0 mt-3 lg:top-1/2 lg:right-auto lg:left-full lg:mt-0 lg:ml-6 lg:-translate-y-1/2"

const pieces: Piece[] = [
  {
    id: "morango",
    src: morango,
    alt: "Morango fresco",
    place: "left-[66%] top-[33%] w-[22vw] lg:left-[62%] lg:top-[29%] lg:w-[9vw]",
    tilt: 14,
    depth: "front",
    anchor: "left-[54%] top-[1%] w-[42%]",
    anchorRot: 24,
    lift: { x: 0.02, y: -0.07 },
    at: 0,
    drift: { x: 6, y: -10, r: 5 },
    label: { text: "Morango", className: LABEL_SIDE },
    sizes: "(min-width: 1024px) 10vw, 24vw",
  },
  {
    id: "morango-fundo",
    src: morango,
    alt: "",
    place: "left-[6%] top-[31%] w-[11vw] lg:left-[31%] lg:top-[27%] lg:w-[4.4vw]",
    tilt: -28,
    depth: "back",
    anchor: "left-[20%] top-[2%] w-[26%]",
    anchorRot: -14,
    lift: { x: -0.02, y: -0.06 },
    at: 0.15,
    drift: { x: -4, y: -8, r: -4 },
    sizes: "(min-width: 1024px) 5vw, 12vw",
  },
  {
    id: "banana",
    src: banana,
    alt: "Rodelas de banana",
    place: "left-[3%] top-[51%] w-[31vw] lg:left-[16%] lg:top-[47%] lg:w-[13vw]",
    tilt: -8,
    depth: "front",
    anchor: "left-[-16%] top-[7%] w-[56%]",
    anchorRot: -6,
    lift: { x: -0.03, y: -0.05 },
    at: 0.7,
    drift: { x: -6, y: 8, r: -3 },
    label: { text: "Banana", className: "top-full left-[6%] mt-3 lg:mt-4 max-lg:[&_[data-label-line]]:hidden" },
    sizes: "(min-width: 1024px) 14vw, 32vw",
  },
  {
    id: "banana-rodela",
    src: bananaRodela,
    alt: "",
    place: "left-[79%] top-[55%] w-[13vw] lg:left-[27%] lg:top-[70%] lg:w-[4.8vw]",
    tilt: 24,
    depth: "front",
    anchor: "left-[4%] top-[5%] w-[22%]",
    anchorRot: 8,
    lift: { x: -0.01, y: -0.05 },
    at: 0.85,
    drift: { x: 4, y: -6, r: 8 },
    sizes: "(min-width: 1024px) 6vw, 14vw",
  },
  {
    id: "granola",
    src: granola,
    alt: "Granola crocante",
    place: "left-[70%] top-[75%] w-[24vw] lg:left-[66%] lg:top-[63%] lg:w-[8.5vw]",
    tilt: 6,
    depth: "front",
    anchor: "left-[30%] top-[17%] w-[38%]",
    anchorRot: 0,
    lift: { x: 0.01, y: -0.04 },
    at: 1.3,
    drift: { x: 4, y: 6, r: 3 },
    label: { text: "Granola", className: LABEL_SIDE },
    sizes: "(min-width: 1024px) 10vw, 26vw",
  },
  {
    id: "granola-pedaco",
    src: granolaPedaco,
    alt: "",
    place: "left-[60%] top-[66%] w-[6vw] lg:left-[59.5%] lg:top-[54%] lg:w-[2.4vw]",
    tilt: -18,
    depth: "front",
    anchor: "left-[44%] top-[14%] w-[13%]",
    anchorRot: 0,
    lift: { x: 0.005, y: -0.05 },
    at: 1.45,
    drift: { x: 3, y: -7, r: -10 },
    sizes: "(min-width: 1024px) 3vw, 7vw",
  },
  {
    id: "granola-migalha",
    src: granolaMigalha,
    alt: "",
    place: "left-[22%] top-[81%] w-[4.5vw] lg:left-[72%] lg:top-[55%] lg:w-[1.5vw]",
    tilt: 20,
    depth: "front",
    anchor: "left-[60%] top-[18%] w-[8%]",
    anchorRot: 0,
    lift: { x: 0.01, y: -0.04 },
    at: 1.55,
    drift: { x: -3, y: -5, r: 14 },
    sizes: "(min-width: 1024px) 2vw, 5vw",
  },
  {
    id: "granola-pedaco-2",
    src: granolaPedaco,
    alt: "",
    place: "left-[12%] top-[73%] w-[5vw] lg:left-[37.5%] lg:top-[64%] lg:w-[1.9vw]",
    tilt: 40,
    depth: "back",
    anchor: "left-[30%] top-[18%] w-[10%]",
    anchorRot: 0,
    lift: { x: -0.01, y: -0.04 },
    at: 1.65,
    drift: { x: -3, y: 6, r: 12 },
    sizes: "(min-width: 1024px) 2.4vw, 6vw",
  },
]

const LIFT = 0.55 // seconds to pull a topping out of the cup
const TRAVEL = 1.15 // seconds to float it to its place
const landsAt = (p: Piece) => p.at + LIFT + TRAVEL

export function Montagem() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean }
          const section = ref.current!
          const q = gsap.utils.selector(section)

          // Layout boxes from offset* (they ignore transforms, so they hold at any scroll progress).
          const box = (el: Element) => {
            let x = 0
            let y = 0
            let n = el as HTMLElement | null
            while (n && n !== section) {
              x += n.offsetLeft
              y += n.offsetTop
              n = n.offsetParent as HTMLElement | null
            }
            return { x, y, w: (el as HTMLElement).offsetWidth, h: (el as HTMLElement).offsetHeight }
          }
          const W = () => section.offsetWidth
          const H = () => section.offsetHeight

          gsap.from(q("[data-word]"), {
            yPercent: 105,
            stagger: 0.07,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: { trigger: section, start: "top 70%" },
          })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: desktop ? "+=70%" : "+=50%", // a short hold inside the fold, no extra section
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })

          // The thread sways with the scroll and ends finer; the drop on the tip swells a little.
          tl.fromTo(q("[data-fio]"), { attr: { d: FIO[0].body } }, { attr: { d: FIO[1].body }, duration: 1.8, ease: "sine.inOut" }, 0)
          tl.to(q("[data-fio]"), { attr: { d: FIO[2].body }, duration: 2, ease: "sine.inOut" }, 1.8)
          tl.fromTo(q("[data-fio-brilho]"), { attr: { d: FIO[0].shine } }, { attr: { d: FIO[1].shine }, duration: 1.8, ease: "sine.inOut" }, 0)
          tl.to(q("[data-fio-brilho]"), { attr: { d: FIO[2].shine }, duration: 2, ease: "sine.inOut" }, 1.8)
          tl.fromTo(q("[data-gota]"), { scale: 1 }, { scale: 1.25, duration: 1.8, ease: "sine.inOut", transformOrigin: "50% 30%" }, 0)
          tl.to(q("[data-gota]"), { scale: 1.08, duration: 2, ease: "sine.inOut" }, 1.8)

          pieces.forEach((p) => {
            const el = q(`[data-piece="${p.id}"]`)[0]
            const anchorEl = q(`[data-anchor="${p.id}"]`)[0]
            const A = () => box(anchorEl)
            const S = () => box(el)
            // Offset that puts the piece's centre on its spot in the cup.
            const dx = () => A().x + A().w / 2 - (S().x + S().w / 2)
            const dy = () => A().y + A().h / 2 - (S().y + S().h / 2)
            const inCup = () => A().w / S().w

            // In the cup → pulled up and out → floats to its place → slow drift.
            tl.fromTo(
              el,
              { x: dx, y: dy, scale: inCup, rotation: p.anchorRot - p.tilt },
              {
                x: () => dx() * 0.72 + W() * p.lift.x,
                y: () => dy() * 0.72 + H() * p.lift.y,
                scale: () => inCup() + (1 - inCup()) * 0.35,
                rotation: (p.anchorRot - p.tilt) * 0.6,
                duration: LIFT,
                ease: "power2.out",
              },
              p.at
            )
            tl.to(el, { x: 0, y: 0, scale: 1, rotation: 0, duration: TRAVEL, ease: "power1.inOut" }, p.at + LIFT)
            tl.to(el, { x: p.drift.x, y: p.drift.y, rotation: p.drift.r, duration: 0.9, ease: "sine.inOut" }, 3)

            // Its contact shadow on the açaí goes as it lifts.
            const contact = q(`[data-contact="${p.id}"]`)
            if (contact.length) tl.fromTo(contact, { opacity: 1 }, { opacity: 0, duration: 0.35 }, p.at)

            // The name draws in just before the topping settles beside it.
            const label = q(`[data-label="${p.id}"]`)[0]
            if (label) {
              const at = landsAt(p) - 0.35
              tl.from(label.querySelector("[data-label-line]"), { scaleX: 0, transformOrigin: "left center", duration: 0.4 }, at)
              tl.from(label.querySelector("[data-label-text]"), { yPercent: 110, duration: 0.45, ease: "power3.out" }, at + 0.1)
            }
          })

          tl.to({}, { duration: 0.2 }, 3.9)
        }
      )
    },
    { scope: ref }
  )

  const pieceEl = (p: Piece) => (
    <div key={p.id} className={`absolute ${p.place} ${p.depth === "back" ? "z-10" : "z-30"}`}>
      <div data-piece={p.id} className="will-change-transform">
        <div className="drop-shadow-[0_18px_22px_rgb(42_10_31/0.18)]" style={{ rotate: `${p.tilt}deg` }}>
          <Image src={p.src} alt={p.alt} loading="eager" sizes={p.sizes} className="h-auto w-full" />
        </div>
      </div>
      {p.label && (
        <div data-label={p.id} className={`absolute flex items-center gap-3 whitespace-nowrap ${p.label.className}`}>
          <span data-label-line aria-hidden className="block h-px w-6 bg-ink/35 lg:w-9" />
          <span className="mask">
            <span data-label-text className="text-[0.68rem] font-medium tracking-[0.32em] text-ink/75 uppercase lg:text-[0.76rem]">
              {p.label.text}
            </span>
          </span>
        </div>
      )}
    </div>
  )

  return (
    <section ref={ref} id="conteudo" className="relative h-svh min-h-[640px] overflow-hidden bg-cream">
      <div className="wrap absolute inset-x-0 top-[96px] z-20 text-center lg:top-[112px]">
        <h2 className="display text-[clamp(2.4rem,6.2vw,5.6rem)] font-[520] text-ink">
          {"Seu rolê merece açaí.".split(" ").map((word, i) => (
            <span key={i} className="mask inline-block align-top">
              <span data-word className="inline-block">
                {word}
                {" "}
              </span>
            </span>
          ))}
        </h2>
      </div>

      {pieces.filter((p) => p.depth === "back").map(pieceEl)}

      {/* The cup never moves. Anchors mark where each topping sits on it. */}
      <div className="absolute inset-x-0 bottom-[9%] z-20 mx-auto aspect-[311/579] h-[47%] lg:bottom-[6%] lg:h-[60%]">
        <span aria-hidden className="absolute -bottom-[2%] left-1/2 h-[6%] w-[105%] -translate-x-1/2 rounded-[50%] bg-plum-deep/20 blur-xl" />
        <Image
          src={copo}
          alt="Copo de açaí com morango, banana, granola e leite condensado"
          loading="eager"
          fill
          sizes="(min-width: 1024px) 300px, 200px"
          className="object-contain drop-shadow-[0_30px_40px_rgb(42_10_31/0.2)]"
        />

        {/* Condensed milk: from the top of the fold down to the tip of the swirl (51.4% across the cup photo). */}
        <svg
          aria-hidden
          viewBox={`0 0 ${FIO_W} ${FIO_H}`}
          preserveAspectRatio="none"
          className="absolute bottom-[97.2%] left-[51.4%] h-[97%] w-full -translate-x-1/2 overflow-visible drop-shadow-[0_6px_8px_rgb(42_10_31/0.16)] lg:h-[60%]"
        >
          <defs>
            <pattern id="fio-textura" patternUnits="objectBoundingBox" patternContentUnits="objectBoundingBox" width="1" height="1">
              <image href="/img/montagem/leite-fio.webp" width="1" height="1" preserveAspectRatio="none" />
            </pattern>
          </defs>
          <path data-fio d={FIO[2].body} fill="url(#fio-textura)" />
          <path data-fio-brilho d={FIO[2].shine} fill="none" stroke="#fffdf6" strokeOpacity="0.75" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
        <span
          data-gota
          aria-hidden
          className="absolute top-[0.6%] left-[51.4%] aspect-[1/0.85] w-[6.5%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_35%_30%,#fffaf0,#efe0bb_55%,#d9c393)] shadow-[0_2px_3px_rgb(42_10_31/0.18)]"
        />

        {pieces.map((p) => (
          <span key={p.id} data-anchor={p.id} aria-hidden className={`absolute aspect-square ${p.anchor}`}>
            {p.depth === "front" && (
              <span
                data-contact={p.id}
                className="absolute inset-x-[14%] bottom-[16%] h-[14%] rounded-[50%] bg-plum-deep/30 opacity-0 blur-[5px]"
              />
            )}
          </span>
        ))}
      </div>

      {pieces.filter((p) => p.depth === "front").map(pieceEl)}
    </section>
  )
}
