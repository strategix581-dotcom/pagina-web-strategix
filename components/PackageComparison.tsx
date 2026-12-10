"use client"

import { localizedPath, packageMessage } from "@/lib/locales"
import { monthlyRates, rateLabel } from "@/lib/pricing"

import { useEffect, useState } from "react"
import type { Language } from "@/components/LanguageProvider"

type Sector = "food" | "beauty" | "nails"
const plans = ["essential", "growth", "pro", "premium"] as const

const content = {
  ES: {
    sectors: { food: "Restaurantes", beauty: "Belleza y estética", nails: "Salones de uñas" },
    intros: {
      food: "Más fotografía de platos, productos y ambiente.",
      beauty: "Más diseños para ofertas y contenido educativo; menos fotos.",
      nails: "Más video y diseños, con optimización de fotos tomadas por el salón.",
    },
    names: { essential: "Esencial", growth: "Crecimiento", pro: "Pro", premium: "Premium" },
    month: "/ mes",
    scope: [["3 reels básicos", "10 fotos o 2 diseños", "4 historias de plantilla al mes", "1 sesión corta"], ["4 reels, hasta 2 Pro", "15 fotos o 4 diseños", "8 historias de plantilla al mes", "1 sesión de contenido"], ["6 reels, hasta 3 Pro", "20 fotos o 6 diseños", "12 historias de plantilla al mes", "Hasta 2 sesiones de contenido"], ["Hasta 8 reels, máximo 1 cinemático", "25 fotos o 8 diseños", "16 historias de plantilla al mes", "Hasta 2 sesiones de contenido"]],
    management: "Programación en Instagram + Facebook",
    cta: "Consultar paquete",
    sectorDetails: "Ver servicios para este sector",
    note: "Tarifas para nuevas cotizaciones. La gestión de Meta Ads, la pauta y los extras se cotizan aparte. Los acuerdos vigentes se mantienen.",
  },
  EN: {
    sectors: { food: "Restaurants", beauty: "Beauty & aesthetics", nails: "Nail salons" },
    intros: {
      food: "More photography for dishes, products and atmosphere.",
      beauty: "More promotional and educational designs; fewer photos.",
      nails: "More video and designs, plus editing of salon supplied photos.",
    },
    names: { essential: "Essential", growth: "Growth", pro: "Pro", premium: "Premium" },
    month: "/ month",
    scope: [["3 basic reels", "10 photos or 2 designs", "4 template-based stories per month", "1 short session"], ["4 reels, up to 2 Pro", "15 photos or 4 designs", "8 template-based stories per month", "1 content session"], ["6 reels, up to 3 Pro", "20 photos or 6 designs", "12 template-based stories per month", "Up to 2 content sessions"], ["Up to 8 reels, maximum 1 cinematic", "25 photos or 8 designs", "16 template-based stories per month", "Up to 2 content sessions"]],
    management: "Instagram + Facebook scheduling",
    cta: "Ask about this package",
    sectorDetails: "See services for this industry",
    note: "Rates for new quotes. Meta Ads management, ad spend and extras are quoted separately. Existing agreements stay in place.",
  },
  PAP: {
    sectors: { food: "Restorantnan", beauty: "Beleza i estétika", nails: "Salòn di uña" },
    intros: {
      food: "Mas potrèt di plachinan, produktonan i ambiente.",
      beauty: "Mas diseño pa oferta i edukashon; ménos potrèt.",
      nails: "Mas video i diseño, ku optimisashon di potrètnan di e salòn.",
    },
    names: { essential: "Esencial", growth: "Kresementu", pro: "Pro", premium: "Premium" },
    month: "/ luna",
    scope: [["3 reels básiko", "10 potrèt òf 2 diseño", "4 story ku plantilla pa luna", "1 seshon kòrtiku"], ["4 reels, te ku 2 Pro", "15 potrèt òf 4 diseño", "8 story ku plantilla pa luna", "1 seshon di kontenido"], ["6 reels, te ku 3 Pro", "20 potrèt òf 6 diseño", "12 story ku plantilla pa luna", "Te ku 2 seshon di kontenido"], ["Te ku 8 reels, máksimo 1 sinemátiko", "25 potrèt òf 8 diseño", "16 story ku plantilla pa luna", "Te ku 2 seshon di kontenido"]],
    management: "Programashon na Instagram + Facebook",
    cta: "Pidi informashon di pakete",
    sectorDetails: "Mira servisionan pa e sektór aki",
    note: "Preis pa kotisashon nobo. Maneho di Meta Ads, presupuesto di anunsio i ekstranan ta aparte. Palabranan eksistente ta keda na vigor.",
  },
} as const

const whatsapp = "https://wa.me/59996931075"

export default function PackageComparison({ language }: { language: Language }) {
  const [sector, setSector] = useState<Sector>("food")

  useEffect(() => {
    const requestedSector = new URLSearchParams(window.location.search).get("sector")
    if (requestedSector === "food" || requestedSector === "beauty" || requestedSector === "nails") {
      const frame = requestAnimationFrame(() => setSector(requestedSector))
      return () => cancelAnimationFrame(frame)
    }
  }, [])
  const t = content[language]

  return <>
    <div className="sector-tabs" role="group" aria-label="Sector">
      {(Object.keys(t.sectors) as Sector[]).map(key => <button key={key} type="button" className={sector === key ? "active" : ""} aria-pressed={sector === key} onClick={() => setSector(key)}>{t.sectors[key]}</button>)}
    </div>
    <p className="sector-intro">{t.intros[sector]}</p>
    {sector !== "nails" && <a className="sector-detail-link" href={localizedPath(sector === "food" ? "/restaurants" : "/beauty", language)}>{t.sectorDetails} →</a>}
    <div className="package-grid">
      {plans.map((plan, index) => {
        const name = t.names[plan]
        const details = [...t.scope[index], t.management]
        return <article className={`package-card ${plan === "pro" ? "featured" : ""}`} key={plan}>
          <h3>{name}</h3>
          <div className="package-price"><span>XCG</span><strong>{rateLabel(monthlyRates[plan], language)}</strong><small>{t.month}</small></div>
          <ul className="package-inclusions">{details.map(item => <li key={item}>{item}</li>)}</ul>
          <a href={`${whatsapp}?text=${encodeURIComponent(packageMessage(language, name, t.sectors[sector]))}`} target="_blank" rel="noopener noreferrer">{t.cta} <span aria-hidden="true">↗</span></a>
        </article>
      })}
    </div>
    <p className="package-note">{t.note}</p>
  </>
}
