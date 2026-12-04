// Internationalisation for TeleTexas: English / Spanish toggle.
// All fixed UI strings live here.  Dollar figures are NEVER translated —
// they go through rangeText() / money() in pages.js and are never touched here.

// --- translation table --------------------------------------------------
// Keys are canonical English identifiers (never shown directly to users).
// ES strings are reviewed for plain, Texas-friendly Spanish.

const STRINGS = {
  // ---- header / fastext --------------------------------------------------
  "fastext.index":    { en: "Index    ", es: "Indice   " },
  "fastext.ghosts":   { en: "Ghosts   ", es: "Alertas  " },
  "fastext.espanol":  { en: "Espanol  ", es: "English  " },

  // ---- index page --------------------------------------------------------
  "index.tagline1":   { en: " TELETEXT, BACK FROM THE DEAD TO TELL", es: " TELETEXTO, DE REGRESO PARA DECIRLE" },
  "index.tagline2":   { en: " TEXANS WHAT A REPAIR SHOULD COST",    es: " LO QUE DEBE COSTAR UNA REPARACION" },
  "index.how":        { en: "How to read this service",             es: "Como leer este servicio" },
  "index.ghosts":     { en: "GHOST QUOTES: red flags",              es: "ALERTAS: senales de peligro" },
  "index.subtitles":  { en: "Subtitulos en espanol",                es: "Switch to English" },
  "index.credits":    { en: "Sources and credits",                  es: "Fuentes y creditos" },
  "index.footer1":    { en: " Published Texas ranges, ",            es: " Rangos publicados en Texas, " },
  "index.footer2":    { en: " Typical ranges, never a quote.",      es: " Rangos tipicos, no son un presupuesto." },

  // job labels in index list (title-case display versions) -----------------
  "job.ac_repair":          { en: "AC repair",          es: "Reparacion de A/C" },
  "job.roof_repair":        { en: "Roof repair",        es: "Reparacion de techo" },
  "job.foundation_repair":  { en: "Foundation repair",  es: "Reparacion de cimientos" },
  "job.slab_leak":          { en: "Slab leak",          es: "Fuga bajo losa" },
  "job.water_heater":       { en: "Water heater",       es: "Calentador de agua" },

  // ---- how page ----------------------------------------------------------
  "how.title":        { en: " HOW TO READ TELETEXAS",              es: " COMO USAR TELETEXAS" },
  "how.l1":           { en: " Type a page number on the remote or", es: " Escriba un numero de pagina en el" },
  "how.l2":           { en: " your keyboard. P100 is the index.",   es: " control o teclado. P100 es el indice." },
  "how.l3":           { en: " Each city page lists repairs with the", es: " Cada pagina de ciudad muestra" },
  "how.l4":           { en: " lowest and highest price published by", es: " reparaciones con el precio mas bajo" },
  "how.l5":           { en: " the cited sources for that city.",     es: " y mas alto de las fuentes citadas." },
  "how.l6":           { en: " These are typical ranges, not quotes.", es: " Son rangos tipicos, no presupuestos." },
  "how.l7":           { en: " A fair shop confirms an exact price",  es: " Un taller honesto confirma el precio" },
  "how.l8":           { en: " in writing before work starts.",       es: " por escrito antes de comenzar." },
  "how.l9":           { en: " Press REVEAL to unmask the sources",   es: " Presione REVEAL para ver las fuentes" },
  "how.l10":          { en: " hidden on each page, like the quiz",   es: " ocultas en cada pagina, como las" },
  "how.l11":          { en: " answers on 1980s teletext.",           es: " respuestas del teletexto de los 80." },
  "how.l12":          { en: " HOLD freezes rotating sub-pages.",     es: " HOLD detiene las sub-paginas." },

  // ---- city page ---------------------------------------------------------
  "city.disclaimer":  { en: " Typical published range. Not a quote.", es: " Rango publicado. No es un presupuesto." },
  "city.sources":     { en: " Sources: P",                            es: " Fuentes: P" },
  "city.guide":       { en: "  Guide: tap here",                      es: "  Guia: toque aqui" },

  // ---- sources page title prefix -----------------------------------------
  "sources.title":    { en: " SOURCES: ",   es: " FUENTES: " },

  // ---- ghost quotes page -------------------------------------------------
  "ghost.title":      { en: " GHOST QUOTES",                           es: " ALERTAS DE PRESUPUESTO" },
  "ghost.subtitle":   { en: " Signs a repair price may be haunted",    es: " Senales de que el precio es dudoso" },
  "ghost.l1":         { en: " * A price far outside the range on",     es: " * Un precio muy fuera del rango en" },
  "ghost.l2":         { en: "   this service, with no reason given",   es: "   este servicio, sin razon explicada" },
  "ghost.l3":         { en: " * Pressure to sign today, at the door",  es: " * Presion para firmar hoy mismo" },
  "ghost.l4":         { en: " * Full payment asked before any work",   es: " * Pago total antes de iniciar la obra" },
  "ghost.l5":         { en: " * No written estimate, no address,",     es: " * Sin presupuesto escrito ni direccion," },
  "ghost.l6":         { en: "   no business name on the paperwork",    es: "   ni nombre del negocio en el contrato" },
  "ghost.l7":         { en: " * Storm chasers who just arrived in",    es: " * Contratistas que llegaron tras la" },
  "ghost.l8":         { en: "   town after hail or a hurricane",       es: "   tormenta de granizo o huracan" },
  "ghost.l9":         { en: " Ask for the price in writing. Get a",    es: " Pida el precio por escrito. Busque un" },
  "ghost.l10":        { en: " second quote on big jobs. HVAC techs",   es: " segundo presupuesto. Tecnicos de HVAC" },
  "ghost.l11":        { en: " and electricians are licensed by the",   es: " y electricistas tienen licencia del" },
  "ghost.l12":        { en: " TDLR: check at tdlr.texas.gov.",         es: " TDLR: verifique en tdlr.texas.gov." },
  "ghost.l13":        { en: " A high price is not always a scam. Old", es: " Un precio alto no es siempre fraude." },
  "ghost.l14":        { en: " homes, access and parts can cost more.", es: " Casas viejas y piezas cuestan mas." },

  // ---- subtitle / P888 page ---------------------------------------------
  "sub.title":        { en: " SUBTITULOS  P888",                       es: " ESPANOL     P888" },
  "sub.l1en":         { en: " Press CYAN to toggle Spanish mode",      es: " Presione CYAN para activar" },
  "sub.l2en":         { en: " on every page.",                         es: " el modo en espanol." },
  "sub.l1es":         { en: " Presione CYAN para activar",             es: " Press CYAN to switch back" },
  "sub.l2es":         { en: " el modo en espanol.",                    es: " to English." },
  "sub.nowon":        { en: " Spanish is ON.  All pages are now",      es: " Espanol ACTIVO. Todas las paginas" },
  "sub.nowon2":       { en: " shown in Spanish.",                      es: " estan en espanol." },
  "sub.nowoff":       { en: " English is ON.",                         es: " Ingles ACTIVO." },

  // ---- credits page -----------------------------------------------------
  "credits.title":    { en: " SOURCES AND CREDITS",          es: " FUENTES Y CREDITOS" },
  "credits.l1":       { en: " Price ranges: Texas Repair Costs",        es: " Rangos de precios: Texas Repair Costs" },
  "credits.l2":       { en: " (texasrepaircosts.com), compiled from",   es: " (texasrepaircosts.com), compilado de" },
  "credits.l3":       { en: " cited cost guides, contractor price",     es: " guias de costos y datos publicos." },
  "credits.l4":       { en: " lists and public data. Each city page",   es: " Cada pagina de ciudad lista sus propias" },
  "credits.l5":       { en: " lists its own sources: add 50 to the",   es: " fuentes: sume 50 al numero de pagina" },
  "credits.l6":       { en: " page number, then press REVEAL.",         es: " y luego presione REVEAL." },
  "credits.snapshot": { en: " Data snapshot: ",                         es: " Datos tomados: " },
  "credits.built1":   { en: " Built by Summerlin Automation,",          es: " Creado por Summerlin Automation," },
  "credits.built2":   { en: " El Paso, Texas.",                         es: " El Paso, Texas." },
  "credits.disclaimer": { en: " Not a quote, not advice, no warranty.", es: " No es presupuesto, consejo o garantia." },
};

// ---- runtime state -------------------------------------------------------
const LS_KEY = "tt_lang";

export let lang = "en";

export function setLang(l) {
  lang = l === "es" ? "es" : "en";
  try { localStorage.setItem(LS_KEY, lang); } catch (_) { /* SSR / test env */ }
}

/** Load persisted language preference (call once on startup). */
export function loadLang() {
  try {
    const v = localStorage.getItem(LS_KEY);
    if (v === "es" || v === "en") lang = v;
  } catch (_) { /* SSR / test env */ }
}

/** Translate a key; falls back to English when a Spanish string is missing. */
export function t(key) {
  const entry = STRINGS[key];
  if (!entry) return key; // missing key — return key so nothing silently breaks
  return (lang === "es" && entry.es) ? entry.es : entry.en;
}

/** Toggle between en / es, persist, return new lang. */
export function toggleLang() {
  setLang(lang === "en" ? "es" : "en");
  return lang;
}

// ---- Spanish glosses for common item names (task 10) ---------------------
// Keys are exact item name strings from data/prices.json.
// Values are plain-language Spanish glosses (≤38 chars).
// Item names from the data stay in English; the gloss appears as a subtitle
// line below the item name when lang === "es".
const GLOSSES = {
  // Diagnostic / service call
  "Diagnostic / service call":        "Visita de diagnostico",
  "Diagnostic or service call":       "Visita de diagnostico",
  "Service call / diagnostic fee":    "Visita de diagnostico",
  // Capacitor
  "Capacitor":                        "Capacitor (parte electrica)",
  "Capacitor replacement":            "Cambio de capacitor",
  "Capacitor or contactor (one local flat range)": "Capacitor o contactor",
  // Leak repair
  "Leak repair":                      "Reparacion de fuga",
  "Single leak repair":               "Reparacion de una fuga",
  "Single-point leak repair":         "Reparacion de una fuga",
  "Refrigerant leak repair":          "Reparacion de fuga de refrigerante",
  "Refrigerant leak repair + recharge":     "Fuga de refrigerante + recarga",
  "Refrigerant leak repair and recharge":   "Fuga de refrigerante + recarga",
  "Refrigerant leak repair plus recharge":  "Fuga de refrigerante + recarga",
  // Emergency tarp
  "Emergency tarp":                   "Lona de emergencia",
  "Emergency tarp / dry-in":          "Lona de emergencia",
  "Emergency tarp / temporary dry-in":"Lona temporal de emergencia",
  "Emergency tarp after a storm":     "Lona de emergencia post-tormenta",
  "Emergency tarping":                "Lona de emergencia",
  "Emergency tarping after a storm":  "Lona post-tormenta",
  // Piers
  "Per pier":                         "Por pilote",
  "Per pier, all types":              "Por pilote (todos los tipos)",
  "Helical piers":                    "Pilotes helicoidales",
  "Helical pier (each)":              "Pilote helicoidal (c/u)",
  "Steel push piers":                 "Pilotes de acero",
  "Steel push pier (each)":           "Pilote de acero (c/u)",
  "Pressed concrete pier (each)":     "Pilote de concreto (c/u)",
  "Pressed concrete pier or piling (each)": "Pilote de concreto (c/u)",
  "Drilled concrete pier (each)":     "Pilote perforado (c/u)",
  "Drilled bell-bottom piers":        "Pilotes perforados acampanados",
  "Piering or underpinning":          "Pilotaje o refuerzo",
  "Piering / stabilizing":            "Pilotaje y estabilizacion",
  "Pier and beam leveling":           "Nivelacion de vigas y pilotes",
  "Pier-and-beam re-leveling":        "Nivelacion de vigas y pilotes",
  "Pier-and-beam releveling":         "Nivelacion de vigas y pilotes",
};

/**
 * Return the Spanish gloss for an item name, or null if none exists.
 * Always returns null when lang is "en".
 */
export function glossItem(name) {
  if (lang !== "es") return null;
  return GLOSSES[name] ?? null;
}
