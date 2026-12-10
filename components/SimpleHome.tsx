"use client"

import { localizedPath, serviceMessage, projectMessage } from "@/lib/locales"

import Image from "next/image"
import { useLanguage } from "@/components/LanguageProvider"
import PackageComparison from "@/components/PackageComparison"
import IndividualServices from "@/components/IndividualServices"
import ClientCases from "@/components/ClientCases"

type Language = "ES" | "EN" | "PAP"

const copy = {
  ES: {
    kicker: "MARKETING Y SOLUCIONES DIGITALES · CURAÇAO",
    title: "Contenido y marketing para restaurantes y negocios de belleza en Curaçao.",
    intro: "Creamos Reels, fotografía, campañas y sitios con reservas para que más personas conozcan tu negocio y sepan cómo reservar.",
    seePrices: "Ver servicios y precios",
    restaurantPath: "Tengo un restaurante",
    beautyPath: "Tengo un negocio de belleza",
    talk: "Hablar por WhatsApp",
    servicesLabel: "ELIGE LO QUE NECESITAS",
    serviceCta: "Consultar servicio",
    serviceDetails: "Ver detalles",
    servicesTitle: "Todo claro desde el principio.",
    servicesIntro: "Elige lo que necesitas. Podemos trabajar por servicio, con un paquete mensual o con una solución personalizada.",
    services: [
      ["Contenido audiovisual", "Reels, fotografía profesional y piezas gráficas para mostrar tu negocio.", "Reels grabados desde 275 XCG · Fotos desde 400 XCG"],
      ["Redes sociales y anuncios", "Planificación, publicaciones y campañas en Meta para llegar a más clientes.", "Paquetes desde 1.100 XCG/mes"],
      ["Diseño web", "Páginas rápidas y claras que presentan tu oferta y facilitan el contacto.", "Landing 1.200–1.600 XCG · Web 2.000–3.000 XCG"],
      ["Reservas y automatizaciones", "Sistemas de citas, formularios y flujos que ahorran tiempo a tu equipo.", "Web + integración de reservas 2.800–3.800 XCG · Automatizaciones a medida"],
    ],
    portfolioLabel: "PORTAFOLIO",
    portfolioTitle: "Mira el trabajo antes de elegir.",
    portfolioIntro: "Explora una selección visual de fotografía y video organizada por sector.",
    portfolioCta: "Ver portafolio",
    portfolioBeauty: "Beauty",
    portfolioBeautyText: "Belleza, estética y servicios personales.",
    portfolioFood: "Gastronomía",
    portfolioFoodText: "Restaurantes, productos y experiencias culinarias.",
    packagesLabel: "PAQUETES MENSUALES",
    packagesTitle: "Precios visibles. Alcance claro.",
    packagesIntro: "Elige tu sector y compara qué incluye cada paquete antes de contactarnos.",
    fullPrices: "Ver tarifario completo",
    customLabel: "PROYECTOS A MEDIDA",
    customTitle: "¿Necesitas una web o un sistema específico?",
    customBody: "Las webs y reservas tienen rangos de precios visibles arriba. Menús digitales, pedidos, integraciones y automatizaciones se cotizan según las funciones necesarias. Siempre recibirás el precio final antes de empezar.",
    customPrice: "Precio según alcance",
    customCta: "Pedir una cotización",
    contactLabel: "SIGUIENTE PASO",
    contactTitle: "Cuéntanos qué necesita tu negocio.",
    contactBody: "En una conversación breve identificamos el servicio o paquete adecuado y te enviamos una propuesta clara.",
  },
  EN: {
    kicker: "MARKETING & DIGITAL SOLUTIONS · CURAÇAO",
    title: "Content and marketing for restaurants and beauty businesses in Curaçao.",
    intro: "We create Reels, photography, campaigns and booking websites so more people can discover your business and know how to book.",
    seePrices: "See services and prices",
    restaurantPath: "I run a restaurant",
    beautyPath: "I run a beauty business",
    talk: "Chat on WhatsApp",
    servicesLabel: "CHOOSE WHAT YOU NEED",
    serviceCta: "Ask about this service",
    serviceDetails: "See details",
    servicesTitle: "Clear from the start.",
    servicesIntro: "Choose what you need: a single service, a monthly package or a custom solution.",
    services: [
      ["Photo & video content", "Reels, professional photography and design that show your business at its best.", "Filmed reels from XCG 275 · Photos from XCG 400"],
      ["Social media & ads", "Planning, publishing and Meta campaigns to reach more customers.", "Packages from XCG 1,100/month"],
      ["Website design", "Fast, clear websites that explain your offer and make contact easy.", "Landing XCG 1,200–1,600 · Website XCG 2,000–3,000"],
      ["Bookings & automation", "Booking systems, forms and workflows that save your team time.", "Website + booking integration XCG 2,800–3,800 · Custom automation"],
    ],
    portfolioLabel: "PORTFOLIO",
    portfolioTitle: "See the work before you choose.",
    portfolioIntro: "Explore a visual selection of photography and video organized by industry.",
    portfolioCta: "View portfolio",
    portfolioBeauty: "Beauty",
    portfolioBeautyText: "Beauty, wellness and personal services.",
    portfolioFood: "Food",
    portfolioFoodText: "Restaurants, products and culinary experiences.",
    packagesLabel: "MONTHLY PACKAGES",
    packagesTitle: "Visible prices. Clear scope.",
    packagesIntro: "Choose your industry and compare exactly what each package includes.",
    fullPrices: "See the full rate card",
    customLabel: "CUSTOM PROJECTS",
    customTitle: "Need a website or a specific system?",
    customBody: "Website and booking price ranges are shown above. Digital menus, online orders, integrations and automation are quoted by scope. You receive a final price before work starts.",
    customPrice: "Price based on scope",
    customCta: "Request a quote",
    contactLabel: "NEXT STEP",
    contactTitle: "Tell us what your business needs.",
    contactBody: "In a short conversation, we identify the right service or package and send you a clear proposal.",
  },
  PAP: {
    kicker: "MARKETING I SOLUSHON DIGITAL · KÒRSOU",
    title: "Kontenido i marketing pa restorant i negoshi di bellesa na Kòrsou.",
    intro: "Nos ta traha Reels, potrèt, kampaña i website ku reservashon pa mas hende konosé bo negoshi i sa kon pa reservá.",
    seePrices: "Mira servisionan i preisnan",
    restaurantPath: "Mi tin un restorant",
    beautyPath: "Mi tin un negoshi di bellesa",
    talk: "Papía via WhatsApp",
    servicesLabel: "SKOHE LOKE BO TIN MESTER",
    serviceCta: "Pidi informashon",
    serviceDetails: "Mira detayenan",
    servicesTitle: "Tur kos kla for di kuminsamentu.",
    servicesIntro: "Skohe loke bo tin mester: un servisio, un pakete mensual òf un solushon personalisá.",
    services: [
      ["Kontenido audiovisual", "Reels, potrèt profesional i diseño pa mustra bo negoshi.", "Reels grabá for di 275 XCG · Foto for di 400 XCG"],
      ["Rednan sosial i anunsio", "Planifikashon, publikashon i kampañanan di Meta pa yega mas kliente.", "Paketnan for di 1.100 XCG/luna"],
      ["Diseño di website", "Páginanan lihé i kla ku ta presentá bo oferta i hasi kontakto fásil.", "Landing 1.200–1.600 XCG · Website 2.000–3.000 XCG"],
      ["Reservashon i automashon", "Sistema di sita, formulario i proseso ku ta spar tempu.", "Website + integrashon di reservashon 2.800–3.800 XCG · Automashon personalisá"],
    ],
    portfolioLabel: "PORTAFOLIO",
    portfolioTitle: "Mira e trabou promé ku bo skohe.",
    portfolioIntro: "Eksplorá un selekshon visual di fotografia i video organisá pa sektór.",
    portfolioCta: "Mira portafolio",
    portfolioBeauty: "Beauty",
    portfolioBeautyText: "Beleza, bienestar i servisionan personal.",
    portfolioFood: "Gastronomia",
    portfolioFoodText: "Restorant, produkto i eksperensianan kulinario.",
    packagesLabel: "PAKETNAN MENSUAL",
    packagesTitle: "Preisnan visibel. Kontenido kla.",
    packagesIntro: "Skohe bo sektór i kompará kiko kada pakete ta inkluí.",
    fullPrices: "Mira e lista kompleto di preis",
    customLabel: "PROYEKTONAN PERSONALISÁ",
    customTitle: "Bo tin mester di un website òf sistema spesífiko?",
    customBody: "Rangonan di preis pa website i reservashon ta mustrá ariba. Menu digital, pedido, integrashon i automashon ta haña kotisashon segun e proyekto. Bo ta haña e preis final promé ku kuminsá.",
    customPrice: "Preis segun e proyekto",
    customCta: "Pidi un kotisashon",
    contactLabel: "SIGUIENTE PASO",
    contactTitle: "Konta nos kiko bo negoshi tin mester.",
    contactBody: "Den un kòmbersashon kortiku nos ta haña e servisio òf pakete adekuá i manda bo un proposishon kla.",
  },
} satisfies Record<Language, {
  kicker: string; title: string; intro: string; seePrices: string; talk: string; restaurantPath: string; beautyPath: string;
  servicesLabel: string; serviceCta: string; serviceDetails: string; servicesTitle: string; servicesIntro: string; services: string[][];
  portfolioLabel: string; portfolioTitle: string; portfolioIntro: string; portfolioCta: string;
  portfolioBeauty: string; portfolioBeautyText: string; portfolioFood: string; portfolioFoodText: string;
  packagesLabel: string; packagesTitle: string; packagesIntro: string; fullPrices: string;
  customLabel: string; customTitle: string; customBody: string;
  customPrice: string; customCta: string; contactLabel: string; contactTitle: string; contactBody: string;
}>

const whatsapp = "https://wa.me/59996931075"
const servicePaths = [
  "/needs/better-content",
  "/needs/social-media",
  "/needs/website",
  "/needs/online-bookings",
]

export default function SimpleHome() {
  const { language } = useLanguage()
  const t = copy[language]

  return (
    <main className="simple-home">
      <section className="simple-hero page-shell">
        <div className="simple-hero-copy">
          <span className="eyebrow">{t.kicker}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
          <div className="simple-actions">
            <a className="button-primary" href="#services">{t.seePrices} <span aria-hidden="true">↘</span></a>
            <a className="button-secondary" href={whatsapp} target="_blank" rel="noopener noreferrer">{t.talk} <span aria-hidden="true">↗</span></a>
          </div>
          <div className="simple-sector-paths">
            <a href={localizedPath("/restaurants", language)}>{t.restaurantPath} <span aria-hidden="true">↗</span></a>
            <a href={localizedPath("/beauty", language)}>{t.beautyPath} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="simple-section page-shell" id="services">
        <div className="section-heading"><span className="eyebrow">{t.servicesLabel}</span><h2>{t.servicesTitle}</h2><p>{t.servicesIntro}</p></div>
        <div className="service-grid">
          {t.services.map(([title, description, price], index) => (
            <article className="service-card" key={title}>
              <span className="service-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <strong className="service-price">{price}</strong>
              <div className="service-links">
                <a className="service-detail-link" href={localizedPath(servicePaths[index], language)}>{t.serviceDetails} →</a>
                <a className="service-link" href={`${whatsapp}?text=${encodeURIComponent(serviceMessage(language, title))}`} target="_blank" rel="noopener noreferrer">{t.serviceCta} ↗</a>
              </div>
            </article>
          ))}
        </div>
        <a className="sector-detail-link" href="#individual-services">{t.fullPrices} →</a>
      </section>

      <section className="simple-section portfolio-section" id="portfolio">
        <div className="page-shell">
          <div className="section-heading portfolio-heading">
            <span className="eyebrow">{t.portfolioLabel}</span>
            <h2>{t.portfolioTitle}</h2>
            <p>{t.portfolioIntro}</p>
          </div>
          <div className="portfolio-entry-grid">
            <a className="portfolio-entry" href={localizedPath("/beauty#industry-work", language)}>
              <Image src="/portfolio/beauty/beauty-photo-03.jpg" alt={language === "ES" ? "Portafolio de fotografía Beauty" : language === "PAP" ? "Portafolio di fotografia Beauty" : "Beauty photography portfolio"} fill sizes="(max-width: 700px) 100vw, 50vw" />
              <span className="portfolio-entry-shade" />
              <div className="portfolio-entry-copy">
                <span>01</span><h3>{t.portfolioBeauty}</h3><p>{t.portfolioBeautyText}</p><strong>{t.portfolioCta} ↗</strong>
              </div>
            </a>
            <a className="portfolio-entry" href={localizedPath("/restaurants#industry-work", language)}>
              <Image src="/portfolio/restaurants/restaurant-photo-04.jpg" alt={language === "ES" ? "Portafolio de fotografía gastronómica" : language === "PAP" ? "Portafolio di fotografia gastronomiko" : "Food photography portfolio"} fill sizes="(max-width: 700px) 100vw, 50vw" />
              <span className="portfolio-entry-shade" />
              <div className="portfolio-entry-copy">
                <span>02</span><h3>{t.portfolioFood}</h3><p>{t.portfolioFoodText}</p><strong>{t.portfolioCta} ↗</strong>
              </div>
            </a>
          </div>
        </div>
      </section>

      <ClientCases language={language} />

      <IndividualServices language={language} />

      <section className="simple-section packages-section" id="packages">
        <div className="page-shell">
          <div className="section-heading"><span className="eyebrow">{t.packagesLabel}</span><h2>{t.packagesTitle}</h2><p>{t.packagesIntro}</p></div>
          <PackageComparison language={language} />
        </div>
      </section>

      <section className="simple-section page-shell custom-section" id="custom">
        <div><span className="eyebrow">{t.customLabel}</span><h2>{t.customTitle}</h2><p>{t.customBody}</p></div>
        <div className="custom-price"><span>{t.customPrice}</span><a className="button-primary" href={`${whatsapp}?text=${encodeURIComponent(projectMessage[language])}`} target="_blank" rel="noopener noreferrer">{t.customCta} ↗</a></div>
      </section>

      <section className="simple-contact page-shell" id="contact">
        <div className="contact-copy">
          <span className="eyebrow">{t.contactLabel}</span>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <a className="button-primary" href={whatsapp} target="_blank" rel="noopener noreferrer">{t.talk} ↗</a>
        </div>
        <div className="marketing-visual" aria-hidden="true">
          <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" fill="none">
            <defs>
              <linearGradient id="marketing-line" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#7251bd" /><stop offset="1" stopColor="#c5a4ff" /></linearGradient>
              <linearGradient id="marketing-bars" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#7b51d0" stopOpacity=".05" /><stop offset="1" stopColor="#a981fa" stopOpacity=".5" /></linearGradient>
            </defs>
            <g stroke="#8a6eaa" strokeOpacity=".2" strokeWidth="1">
              <path d="M30 320H575M30 250H575M30 180H575M30 110H575" />
              <path d="M95 75V330M185 75V330M275 75V330M365 75V330M455 75V330M545 75V330" />
            </g>
            <g fill="url(#marketing-bars)">
              <rect x="74" y="270" width="32" height="50" rx="5" /><rect x="144" y="238" width="32" height="82" rx="5" />
              <rect x="214" y="258" width="32" height="62" rx="5" /><rect x="284" y="210" width="32" height="110" rx="5" />
              <rect x="354" y="178" width="32" height="142" rx="5" /><rect x="424" y="193" width="32" height="127" rx="5" />
              <rect x="494" y="125" width="32" height="195" rx="5" />
            </g>
            <path d="M42 275C95 270 118 240 166 251S230 227 273 211 346 222 387 165 473 170 553 91" stroke="url(#marketing-line)" strokeWidth="4" strokeLinecap="round" />
            <g fill="#b48cff" stroke="#20142d" strokeWidth="5">
              <circle cx="166" cy="251" r="7" /><circle cx="273" cy="211" r="7" /><circle cx="387" cy="165" r="7" /><circle cx="553" cy="91" r="8" />
            </g>
            <g stroke="#b48cff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".8">
              <circle cx="502" cy="62" r="25" strokeOpacity=".35" />
              <path d="M493 65l7 6 12-16" />
              <circle cx="121" cy="132" r="22" strokeOpacity=".3" />
              <path d="M111 129c0-7 10-9 12-2 2-7 12-5 12 2 0 7-12 14-12 14s-12-7-12-14Z" />
            </g>
          </svg>
        </div>
      </section>
    </main>
  )
}
