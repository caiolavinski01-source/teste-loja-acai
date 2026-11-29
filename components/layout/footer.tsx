import Image from "next/image"

import { credits, nav, site } from "@/lib/content"
import logo from "@/public/brand/logo-acaidabarra.svg"

export function Footer() {
  return (
    <footer className="bg-plum-deep pb-10 text-white/70">
      <div className="wrap border-t border-white/10 pt-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Image src={logo} alt="Açaí da Barra" className="h-14 w-auto" />
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="link-draw inline-flex min-h-11 items-center hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.lovers} target="_blank" rel="noopener" className="link-draw inline-flex min-h-11 items-center hover:text-white">
                barralovers.com.br
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-10 text-[0.85rem]">
          © {new Date().getFullYear()} {site.name} · {site.unit}
        </p>
        <p className="mt-3 text-[0.72rem] leading-relaxed text-white/40">
          Fotos:{" "}
          {credits.map((c, i) => (
            <span key={c.href}>
              <a href={c.href} target="_blank" rel="noopener" className="underline-offset-2 hover:underline">
                {c.by}
              </a>{" "}
              ({c.licence}){i < credits.length - 1 ? ", " : "."}
            </span>
          ))}{" "}
          via Wikimedia Commons.
        </p>
      </div>
    </footer>
  )
}
