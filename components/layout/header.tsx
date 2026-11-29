"use client"

import { useRef, useState } from "react"
import Image from "next/image"

import { nav, site } from "@/lib/content"
import { ScrollTrigger, useGSAP } from "@/lib/gsap"
import logo from "@/public/brand/logo-acaidabarra.svg"

export function Header() {
  const ref = useRef<HTMLElement>(null)
  const [solid, setSolid] = useState(false)

  useGSAP(() => {
    // Glass bar once the hero has scrolled away.
    ScrollTrigger.create({
      trigger: "#hero",
      start: "bottom 80px",
      onEnter: () => setSolid(true),
      onLeaveBack: () => setSolid(false),
    })
  })

  return (
    <header
      ref={ref}
      data-solid={solid}
      className="group fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 data-[solid=true]:bg-cream/70 data-[solid=true]:shadow-[0_1px_0_rgb(42_10_31/0.08)] data-[solid=true]:backdrop-blur-xl data-[solid=true]:backdrop-saturate-150"
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#hero" aria-label="Açaí da Barra, início" className="shrink-0">
          <Image src={logo} alt="" className="h-9 w-auto md:h-11" preload />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.95rem] text-white transition-colors duration-500 group-data-[solid=true]:text-ink">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="link-draw py-2">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={site.maps}
          target="_blank"
          rel="noopener"
          className="pill min-h-11 bg-white px-5 text-[0.9rem] text-ink group-data-[solid=true]:bg-plum group-data-[solid=true]:text-white"
        >
          Como chegar
        </a>
      </div>
    </header>
  )
}
