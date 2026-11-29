"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, useGSAP)
gsap.defaults({ ease: "power3.out", duration: 1 })

// Every scroll animation runs only inside this query; reduced motion keeps the static layout.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"
export const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"

export { gsap, ScrollTrigger, useGSAP }
