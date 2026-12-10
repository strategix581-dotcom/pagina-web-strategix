"use client"

import Script from "next/script"
import { useEffect, useRef, useState } from "react"
import { useLanguage } from "./LanguageProvider"

const ID = "G-M55SDM9MHK"
const KEY = "strategix-analytics-consent"
type Choice = "accepted" | "rejected"
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  "ga-disable-G-M55SDM9MHK"?: boolean
}

const privacyCopy = {
  ES: {
    label: "Preferencias de privacidad",
    intro: "Con tu permiso, medimos visitas y clics de contacto con Google Analytics. No personalizamos anuncios.",
    detailLabel: "Más información",
    detail: "Usamos estos datos para entender qué páginas ayudan a los visitantes. Vercel también recoge estadísticas sin cookies. No enviamos el contenido de tus mensajes en el evento de contacto. Puedes cambiar tu elección cuando quieras.",
    google: "Cómo utiliza Google los datos",
    decline: "Rechazar",
    accept: "Aceptar analítica",
    settings: "Preferencias de privacidad",
  },
  EN: {
    label: "Privacy preferences",
    intro: "With your permission, we measure visits and contact clicks with Google Analytics. We don’t personalize ads.",
    detailLabel: "More information",
    detail: "We use this data to understand which pages help visitors. Vercel also collects cookieless statistics. Our contact event does not send your message contents. You can change your choice at any time.",
    google: "How Google uses data",
    decline: "Decline",
    accept: "Accept analytics",
    settings: "Privacy preferences",
  },
  PAP: {
    label: "Preferensianan di privasidat",
    intro: "Ku bo pèrmit, nos ta midi bishita i klik pa kontakto ku Google Analytics. Nos no ta personalisá anunsio.",
    detailLabel: "Mas informashon",
    detail: "Nos ta usa e datonan aki pa komprondé kua página ta yuda bishitante. Vercel tambe ta kolektá estadístika sin cookie. Nos no ta manda kontenido di bo mensahe. Bo por kambia bo desishon ora ku bo ke.",
    google: "Kon Google ta usa dato",
    decline: "Rechasá",
    accept: "Aseptá analítika",
    settings: "Preferensianan di privasidat",
  },
} as const

export default function GoogleAnalytics() {
  const { language } = useLanguage()
  const [choice, setChoice] = useState<Choice | null>(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const initialized = useRef(false)
  const t = privacyCopy[language]

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let saved: string | null = null
      try { saved = localStorage.getItem(KEY) } catch { /* Storage may be disabled. */ }
      setChoice(saved === "accepted" || saved === "rejected" ? saved : null)
      setReady(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (choice !== "accepted") return
    const w = window as AnalyticsWindow
    w["ga-disable-G-M55SDM9MHK"] = false
    w.dataLayer = w.dataLayer || []
    w.gtag = w.gtag || function () {
      // Google expects the standard gtag arguments object in the queue.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
    if (!initialized.current) {
      w.gtag("consent", "default", {
        analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      })
      w.gtag("js", new Date())
      w.gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false })
      initialized.current = true
    }
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null
      if (!(link instanceof HTMLAnchorElement)) return
      const url = new URL(link.href, window.location.href)
      if (url.hostname !== "wa.me" && url.hostname !== "api.whatsapp.com") return
      // Record placement only; never send phone numbers or prefilled messages.
      const section = link.closest("section[id], [id=services], [id=packages], [id=custom]")?.id
      w.gtag?.("event", "whatsapp_click", {
        page_path: window.location.pathname,
        placement: ["services", "packages", "custom"].includes(section || "") ? section : "general",
      })
    }
    document.addEventListener("click", click, true)
    return () => document.removeEventListener("click", click, true)
  }, [choice])

  const save = (next: Choice) => {
    try { localStorage.setItem(KEY, next) } catch { /* Consent still works for this visit. */ }
    if (next === "rejected") {
      const w = window as AnalyticsWindow
      w["ga-disable-G-M55SDM9MHK"] = true
      for (const item of document.cookie.split(";")) {
        const name = item.split("=")[0].trim()
        if (name !== "_ga" && !name.startsWith("_ga_")) continue
        for (const domain of ["", `;domain=${location.hostname}`, ";domain=.strategixcuracao.com"]) {
          document.cookie = `${name}=;Max-Age=0;path=/${domain};SameSite=Lax`
        }
      }
    }
    setChoice(next)
    setOpen(false)
  }

  return <>
    {choice === "accepted" && <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />}
    {ready && (choice === null || open) ? (
      <aside id="analytics-preferences" className="analytics-choice" aria-label={t.label}>
        <div className="analytics-inner">
          <div className="analytics-copy">
            <p>{t.intro}</p>
            <details>
              <summary>{t.detailLabel}</summary>
              <p>{t.detail} <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">{t.google}</a>.</p>
            </details>
          </div>
          <div className="analytics-controls">
            <button type="button" onClick={() => save("rejected")}>{t.decline}</button>
            <button type="button" onClick={() => save("accepted")}>{t.accept}</button>
          </div>
        </div>
      </aside>
    ) : ready && (
      <div className="analytics-preferences">
        <div className="analytics-inner">
          <button className="analytics-settings" type="button" onClick={() => setOpen(true)}>{t.settings}</button>
        </div>
      </div>
    )}
  </>
}
