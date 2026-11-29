import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { Hero } from "@/components/sections/hero"
import { Lovers } from "@/components/sections/lovers"
import { Montagem } from "@/components/sections/montagem"
import { Monte } from "@/components/sections/monte"
import { Origem } from "@/components/sections/origem"
import { Toppings } from "@/components/sections/toppings"
import { Visite } from "@/components/sections/visite"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Montagem />
        <Monte />
        <Origem />
        <Toppings />
        <Lovers />
        <Visite />
      </main>
      <Footer />
    </>
  )
}
