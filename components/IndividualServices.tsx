import { localizedPath, serviceMessage } from "@/lib/locales"
import { rateLabel, serviceCatalog } from "@/lib/pricing"
import type { Language } from "@/lib/locales"

const whatsapp = "https://wa.me/59996931075"

const copy = {
  ES: {
    label: "TARIFARIO",
    title: "Servicios y precios por proyecto.",
    intro: "Precios base en XCG para nuevas cotizaciones. No necesitas contratar un paquete mensual.",
    cta: "Consultar este servicio",
    full: "Ver todos los servicios y precios",
    month: "/ mes",
    droneNote: "La sesión depende del clima, la ubicación y las autorizaciones aplicables. Las ubicaciones adicionales se cotizan aparte.",
    note: "El precio final depende del alcance. La pauta, el alojamiento web, las licencias y los extras se cotizan por separado; los impuestos aplicables se indican en la propuesta. Los acuerdos vigentes se mantienen.",
  },
  EN: {
    label: "RATE CARD",
    title: "Services and project pricing.",
    intro: "Starting prices in XCG for new quotes. No monthly package is required.",
    cta: "Ask about this service",
    full: "See all services and prices",
    month: "/ month",
    droneNote: "Sessions depend on weather, location and applicable authorizations. Additional locations are quoted separately.",
    note: "Final pricing depends on scope. Ad spend, hosting, licenses and extras are quoted separately; applicable taxes are shown in the proposal. Existing agreements stay in place.",
  },
  PAP: {
    label: "LISTA DI PREIS",
    title: "Servisionan i preis pa proyekto.",
    intro: "Preis básiko den XCG pa kotisashon nobo. Bo no mester kontratá un pakete mensual.",
    cta: "Pidi informashon",
    full: "Mira tur servisio i preis",
    month: "/ luna",
    droneNote: "E seshon ta dependé di klima, lokalidat i outorisashonnan aplikabel. Lokalidat adishonal ta wordu kotisá aparte.",
    note: "E preis final ta dependé di e trabou. Presupuesto di anunsio, hosting, lisensia i ekstranan ta aparte; e proposishon ta indiká impuesto aplikabel. Palabranan eksistente ta keda na vigor.",
  },
} as const

export default function IndividualServices({ language, mode = "home" }: { language: Language; mode?: "home" | "industry" }) {
  const t = copy[language]
  const groups = mode === "industry" ? serviceCatalog.filter(group => ["photo", "video", "drone"].includes(group.id)) : serviceCatalog
  const content = (
    <div className="individual-services-content">
      <div className="individual-services-heading">
        <span className={mode === "industry" ? "industry-label" : "eyebrow"}>{t.label}</span>
        <h2>{t.title}</h2>
        <p>{t.intro}</p>
      </div>
      <div className="individual-services-grid">
        {groups.map(group => {
          const title = group.titles[language]
          const items = (
            <>
              <dl className="individual-service-list">
                {group.items.map(item => (
                  <div className="individual-service-row" key={item.names[language]}>
                    <dt><strong>{item.names[language]}</strong>{item.details && <small>{item.details[language]}</small>}</dt>
                    <dd><b>XCG</b> {rateLabel(item, language)}{item.monthly && <small>{t.month}</small>}</dd>
                  </div>
                ))}
              </dl>
              <a className="price-service-cta" href={whatsapp + "?text=" + encodeURIComponent(serviceMessage(language, title))} target="_blank" rel="noopener noreferrer">{t.cta} ↗</a>
            </>
          )
          return ["photo", "video", "drone"].includes(group.id) ? (
            <article className="individual-service-group" key={group.id}>
              <div className="individual-service-group-heading"><h3>{title}</h3></div>
              {items}
              {group.id === "drone" && <p className="individual-services-note">{t.droneNote}</p>}
            </article>
          ) : (
            <details className="individual-service-group price-disclosure" key={group.id}>
              <summary><h3>{title}</h3></summary>
              {items}
            </details>
          )
        })}
      </div>
      <p className="individual-services-note">{t.note}</p>
      {mode === "industry" && <a className="sector-detail-link" href={localizedPath("/#individual-services", language)}>{t.full} →</a>}
    </div>
  )

  if (mode === "industry") return <section className="industry-individual-services" id="individual-services"><div className="industry-section-number">03</div>{content}</section>
  return <section className="simple-section page-shell individual-services-section" id="individual-services">{content}</section>
}
