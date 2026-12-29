import type { Language } from "@/lib/locales"

type Localized = Record<Language, string>
type Rate = { min: number; max?: number; from?: boolean; monthly?: boolean }
type Group = { id: string; titles: Localized; items: (Rate & { names: Localized; details?: Localized })[] }

export function rateLabel(rate: Rate, language: Language) {
  const separator = language === "EN" ? "," : "."
  const format = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  const prefix = rate.from ? { ES: "Desde ", EN: "From ", PAP: "For di " }[language] : ""
  return prefix + format(rate.min) + (rate.max ? "–" + format(rate.max) : "")
}

export const monthlyRates = {
  essential: { min: 1100, max: 1250 },
  growth: { min: 1500, max: 1700 },
  pro: { min: 1950, max: 2300 },
  premium: { min: 2650, max: 3200 },
} as const

export const serviceCatalog: Group[] = [
  { id: "photo", titles: {"ES": "Fotografía profesional", "EN": "Professional photography", "PAP": "Fotografia profesional"}, items: [
    {"min": 400, "names": {"ES": "Sesión Content", "EN": "Content session", "PAP": "Seshon di kontenido"}, "details": {"ES": "15 fotos editadas", "EN": "15 edited photos", "PAP": "15 potrèt editá"}},
    {"min": 650, "names": {"ES": "Sesión de marca", "EN": "Brand session", "PAP": "Seshon di marka"}, "details": {"ES": "25 fotos editadas", "EN": "25 edited photos", "PAP": "25 potrèt editá"}},
    {"min": 950, "names": {"ES": "Campaña fotográfica", "EN": "Photo campaign", "PAP": "Kampaña di fotografia"}, "from": true, "details": {"ES": "30–40 fotos y dirección creativa", "EN": "30–40 photos and creative direction", "PAP": "30–40 potrèt i direkshon kreativo"}},
    {"min": 450, "names": {"ES": "Producto Mini", "EN": "Mini product session", "PAP": "Mini seshon di produkto"}, "details": {"ES": "Hasta 5 productos · 10–15 fotos", "EN": "Up to 5 products · 10–15 photos", "PAP": "Te ku 5 produkto · 10–15 potrèt"}},
    {"min": 850, "names": {"ES": "Fotografía de menú", "EN": "Menu photography", "PAP": "Fotografia di menú"}, "from": true, "details": {"ES": "Hasta 10 platos", "EN": "Up to 10 dishes", "PAP": "Te ku 10 plachi"}},
    {"min": 1000, "names": {"ES": "Sesión de foto y video", "EN": "Photo and video session", "PAP": "Seshon di potrèt i video"}, "from": true, "details": {"ES": "15–25 fotos y 2 reels básicos", "EN": "15–25 photos and 2 basic reels", "PAP": "15–25 potrèt i 2 reels básiko"}},
  ] },
  { id: "video", titles: {"ES": "Reels y producción de video", "EN": "Reels and video production", "PAP": "Reels i produkshon di video"}, items: [
    {"min": 275, "names": {"ES": "Reel básico grabado", "EN": "Basic filmed reel", "PAP": "Reel básiko grabá"}, "details": {"ES": "Grabación y edición sencilla", "EN": "Filming and a simple edit", "PAP": "Grabashon i edishon simpel"}},
    {"min": 350, "names": {"ES": "Reel Pro", "EN": "Pro reel", "PAP": "Reel Pro"}, "details": {"ES": "Guion, subtítulos y diseño sonoro", "EN": "Script, captions and sound design", "PAP": "Guion, subtítulo i diseño di zonido"}},
    {"min": 1050, "names": {"ES": "Lote de 4 reels", "EN": "Four-reel batch", "PAP": "Paket di 4 reels"}, "from": true, "details": {"ES": "Una sesión de grabación", "EN": "One filming session", "PAP": "Un seshon di grabashon"}},
    {"min": 600, "names": {"ES": "Reel cinemático vertical", "EN": "Vertical cinematic reel", "PAP": "Reel sinemátiko vertical"}, "from": true, "details": {"ES": "Producción y posproducción avanzada", "EN": "Production and advanced post-production", "PAP": "Produkshon i postprodukshon avansá"}},
    {"min": 850, "names": {"ES": "Anuncio vertical", "EN": "Vertical video ad", "PAP": "Anunsio di video vertical"}, "from": true, "details": {"ES": "Concepto, rodaje y edición", "EN": "Concept, filming and editing", "PAP": "Konsepto, grabashon i edishon"}},
    {"min": 1500, "names": {"ES": "Video de marca cinematográfico", "EN": "Cinematic brand film", "PAP": "Video sinemátiko di marka"}, "max": 2700, "details": {"ES": "Producciones mayores a medida", "EN": "Larger productions quoted separately", "PAP": "Produkshon mas grandi ku kotisashon aparte"}},
    {"min": 650, "names": {"ES": "Episodio sencillo", "EN": "Simple episode", "PAP": "Episodio simpel"}, "from": true, "details": {"ES": "Por episodio · 4 shorts y miniatura", "EN": "Per episode · 4 shorts and a thumbnail", "PAP": "Pa episodio · 4 shorts i un miniatura"}},
    {"min": 150, "names": {"ES": "Edición de reel", "EN": "Reel editing", "PAP": "Edishon di reel"}, "from": true, "details": {"ES": "Con material del cliente", "EN": "Using client-supplied footage", "PAP": "Ku material di kliente"}},
    {"min": 100, "names": {"ES": "Guion para reel", "EN": "Reel script", "PAP": "Guion pa reel"}, "from": true, "details": {"ES": "Guion como servicio individual", "EN": "Standalone script service", "PAP": "Guion komo servisio individual"}},
    {"min": 45, "names": {"ES": "Adaptación de video", "EN": "Video adaptation", "PAP": "Adaptashon di video"}, "from": true, "details": {"ES": "Versión, subtítulos o formato sobre un video aprobado", "EN": "Alternate version, captions or format using an approved video", "PAP": "Vershon, subtítulo òf formato di un video aprobá"}},
  ] },
  { id: "drone", titles: { ES: "Fotografía y video con dron", EN: "Drone photography and video", PAP: "Fotografia i video ku dron" }, items: [
    { min: 350, from: true, names: { ES: "Fotografía aérea", EN: "Aerial photography", PAP: "Fotografia aéreo" }, details: { ES: "Una ubicación · 8 fotos editadas", EN: "One location · 8 edited photos", PAP: "Un lokalidat · 8 potrèt editá" } },
    { min: 450, from: true, names: { ES: "Tomas de video aéreo", EN: "Aerial video footage", PAP: "Tomanan di video aéreo" }, details: { ES: "Una ubicación · 6–10 clips seleccionados, sin montaje", EN: "One location · 6–10 selected clips, no finished edit", PAP: "Un lokalidat · 6–10 clip selektá, sin montahé" } },
    { min: 650, from: true, names: { ES: "Foto y video aéreo", EN: "Aerial photo and video", PAP: "Potrèt i video aéreo" }, details: { ES: "Una ubicación · 10 fotos editadas y 8–12 clips seleccionados", EN: "One location · 10 edited photos and 8–12 selected clips", PAP: "Un lokalidat · 10 potrèt editá i 8–12 clip selektá" } },
    { min: 850, from: true, names: { ES: "Foto y reel aéreo", EN: "Aerial photo and reel", PAP: "Potrèt i reel aéreo" }, details: { ES: "Una ubicación · 10 fotos editadas y un reel vertical de 20–35 segundos", EN: "One location · 10 edited photos and one 20–35 second vertical reel", PAP: "Un lokalidat · 10 potrèt editá i un reel vertikal di 20–35 sekònde" } },
  ] },
  { id: "design", titles: {"ES": "Diseño gráfico", "EN": "Graphic design", "PAP": "Diseño gráfiko"}, items: [
    {"min": 100, "names": {"ES": "Flyer en Photoshop", "EN": "Photoshop flyer", "PAP": "Flyer den Photoshop"}, "from": true},
    {"min": 35, "names": {"ES": "Adaptación de diseño", "EN": "Design resize", "PAP": "Adaptashon di diseño"}, "from": true, "details": {"ES": "Un formato adicional", "EN": "One additional format", "PAP": "Un formato adishonal"}},
    {"min": 180, "names": {"ES": "Carrusel", "EN": "Carousel", "PAP": "Karrusel"}, "from": true, "details": {"ES": "Hasta 5 láminas", "EN": "Up to 5 slides", "PAP": "Te ku 5 lámina"}},
    {"min": 350, "names": {"ES": "Paquete de diseño", "EN": "Design package", "PAP": "Paket di diseño"}, "from": true, "details": {"ES": "4 diseños sobre una plantilla aprobada", "EN": "4 designs using an approved template", "PAP": "4 diseño ku un plantilla aprobá"}},
  ] },
  { id: "social", titles: {"ES": "Redes, Meta y Google", "EN": "Social, Meta and Google", "PAP": "Rednan sosial, Meta i Google"}, items: [
    {"min": 250, "names": {"ES": "Solo programación", "EN": "Scheduling only", "PAP": "Solamente programashon"}, "max": 400, "monthly": true, "details": {"ES": "Hasta 12 publicaciones listas", "EN": "Up to 12 ready-to-publish posts", "PAP": "Te ku 12 publikashon kla"}},
    {"min": 650, "names": {"ES": "Gestión orgánica", "EN": "Organic social management", "PAP": "Maneho orgániko di rednan sosial"}, "max": 950, "monthly": true, "details": {"ES": "Sin rodaje", "EN": "No filming", "PAP": "Sin grabashon"}},
    {"min": 450, "names": {"ES": "Gestión de campaña Meta", "EN": "Meta campaign management", "PAP": "Maneho di kampaña Meta"}, "max": 650, "monthly": true, "details": {"ES": "Una campaña activa · inversión publicitaria aparte", "EN": "One active campaign · ad spend separate", "PAP": "Un kampaña aktivo · presupuesto di anunsio aparte"}},
    {"min": 300, "names": {"ES": "Configuración inicial de Meta", "EN": "Meta setup", "PAP": "Konfigurashon inisial di Meta"}, "max": 450, "details": {"ES": "Si se cotiza por separado", "EN": "When quoted separately", "PAP": "Si ta kotisá aparte"}},
    {"min": 350, "names": {"ES": "Perfil de Negocio de Google", "EN": "Google Business Profile", "PAP": "Perfil di Negoshi na Google"}, "max": 500, "details": {"ES": "Configuración u optimización", "EN": "Setup or optimization", "PAP": "Konfigurashon òf optimisashon"}},
  ] },
  { id: "web", titles: {"ES": "Web, reservas y automatización", "EN": "Websites, bookings and automation", "PAP": "Website, reservashon i automashon"}, items: [
    {"min": 1200, "names": {"ES": "Landing page", "EN": "Landing page", "PAP": "Landing page"}, "max": 1600, "details": {"ES": "Una página, un idioma", "EN": "One page, one language", "PAP": "Un página, un idioma"}},
    {"min": 2000, "names": {"ES": "Web comercial", "EN": "Business website", "PAP": "Website komersial"}, "max": 3000, "details": {"ES": "3–5 páginas", "EN": "3–5 pages", "PAP": "3–5 página"}},
    {"min": 2800, "names": {"ES": "Web con integración de reservas", "EN": "Website with booking integration", "PAP": "Website ku integrashon di reservashon"}, "max": 3800, "details": {"ES": "Integración de una herramienta existente", "EN": "Integration with an existing booking tool", "PAP": "Integrashon ku un herment eksistente"}},
    {"min": 4500, "names": {"ES": "Sistema de reservas personalizado", "EN": "Custom booking system", "PAP": "Sistema di reservashon personalisá"}, "from": true},
    {"min": 850, "names": {"ES": "Menú digital QR", "EN": "Digital QR menu", "PAP": "Menú digital ku QR"}, "max": 1200},
    {"min": 1500, "names": {"ES": "Pedidos por WhatsApp", "EN": "WhatsApp ordering", "PAP": "Pedido pa WhatsApp"}, "from": true},
    {"min": 600, "names": {"ES": "Automatización sencilla", "EN": "Basic automation", "PAP": "Automashon simpel"}, "max": 1200},
    {"min": 100, "names": {"ES": "Soporte web básico", "EN": "Basic website support", "PAP": "Sosten básiko di website"}, "max": 250, "monthly": true},
  ] },
  { id: "brand", titles: {"ES": "Marca y estrategia", "EN": "Brand and strategy", "PAP": "Marka i strategia"}, items: [
    {"min": 150, "names": {"ES": "Consultoría", "EN": "Consulting", "PAP": "Konsultoria"}, "max": 250, "details": {"ES": "60 minutos", "EN": "60 minutes", "PAP": "60 minüt"}},
    {"min": 750, "names": {"ES": "Identidad visual básica", "EN": "Basic visual identity", "PAP": "Identidat visual básiko"}, "max": 1200},
    {"min": 1500, "names": {"ES": "Estrategia de marca e identidad", "EN": "Brand strategy and identity", "PAP": "Strategia i identidat di marka"}, "from": true, "details": {"ES": "Incluye nombre · según alcance", "EN": "Includes naming · scope dependent", "PAP": "Inkluí nòmber · segun e proyekto"}},
  ] },
]
