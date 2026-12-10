import { localizedPath, type Language } from "@/lib/locales"

const copy = {
  ES: {
    label: "TRABAJOS REALES",
    title: "Dos formas de resolver un problema de negocio.",
    cases: [
      { sector: "Restaurantes", client: "Angus Steak House", title: "Reservas directamente desde la web", description: "Para Angus creamos un formulario en el que los comensales eligen fecha, hora y número de personas. Así pueden iniciar su reserva desde el sitio del restaurante, sin tener que escribir primero.", evidence: "Ver el formulario de reservas", services: "Ver servicios para restaurantes" },
      { sector: "Belleza", client: "Dynailsty", title: "Contenido para mostrar el trabajo del salón", description: "Producimos Reels para Dynailsty que muestran el proceso de manicura y los detalles de los diseños. El objetivo es que una persona pueda ver cómo trabaja el salón antes de pedir una cita.", evidence: "Ver el perfil del salón", services: "Ver servicios para negocios de belleza" },
    ],
  },
  EN: {
    label: "REAL CLIENT WORK",
    title: "Two ways to solve a business problem.",
    cases: [
      { sector: "Restaurants", client: "Angus Steak House", title: "Table bookings directly on the website", description: "We built a form for Angus where guests can choose a date, time and party size. They can start a reservation on the restaurant's website without messaging the team first.", evidence: "See the booking form", services: "Explore services for restaurants" },
      { sector: "Beauty", client: "Dynailsty", title: "Content that shows the salon's work", description: "We produce Reels for Dynailsty that show the manicure process and the details in each design. The goal is to let prospective clients see the salon's work before they ask for an appointment.", evidence: "See the salon's profile", services: "Explore services for beauty businesses" },
    ],
  },
  PAP: {
    label: "TRABOU REAL",
    title: "Dos manera pa solushoná un problema di negoshi.",
    cases: [
      { sector: "Restorant", client: "Angus Steak House", title: "Reservashon direktamente riba e website", description: "Pa Angus nos a traha un formulario kaminda klientenan por skohe fecha, ora i kantidat di persona. Nan por kuminsá un reservashon riba website di e restorant sin manda un mensahe promé.", evidence: "Mira e formulario di reservashon", services: "Mira servisionan pa restorant" },
      { sector: "Bellesa", client: "Dynailsty", title: "Kontenido ku ta mustra e trabou di e salon", description: "Nos ta produsí Reels pa Dynailsty ku ta mustra e proseso di manikür i e detayenan di e diseñonan. E meta ta pa kliente por mira kon e salon ta traha promé ku nan pidi un sita.", evidence: "Mira e perfil di e salon", services: "Mira servisionan pa negoshi di bellesa" },
    ],
  },
} as const

const targets = [
  { evidence: "https://www.angussteakhousecurazao.com/reservar", services: "/restaurants" },
  { evidence: "https://www.instagram.com/dynailsty/", services: "/beauty" },
] as const

export default function ClientCases({ language }: { language: Language }) {
  const t = copy[language]
  return (
    <section className="simple-section page-shell client-cases" id="client-cases" aria-labelledby="client-cases-title">
      <div className="section-heading">
        <span className="eyebrow">{t.label}</span>
        <h2 id="client-cases-title">{t.title}</h2>
      </div>
      <div className="client-case-grid">
        {t.cases.map((item, index) => (
          <article className="client-case" key={item.client}>
            <p className="eyebrow">{item.sector} · {item.client}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="client-case-links">
              <a href={targets[index].evidence} target="_blank" rel="noopener noreferrer">
                {item.evidence} <span aria-hidden="true">↗</span>
              </a>
              <a href={localizedPath(targets[index].services, language)}>
                {item.services} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
