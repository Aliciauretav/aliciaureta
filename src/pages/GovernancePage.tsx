import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { CaseFigure } from "../components/CaseFigure";
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown, TrendingUp, Layers } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useIsMobile } from "../components/ui/use-mobile";

// Nota: el proyecto usa un CSS de Tailwind ya compilado (src/index.css), así que
// las utilidades que no aparecen en ese archivo se escriben como estilos en línea.

// ─── DATOS ────────────────────────────────────────────────────────────────────

const metrics = [
  { icon: TrendingUp, value: "Meses → semanas", label: "Lo que dura un proceso de diseño estándar, gracias a componentización y flujos estandarizados" },
  { icon: TrendingUp, value: "Menos tiempo",      label: "De diseño en el Proyecto 311 aplicando componentización (Atomic Design y design tokens), con un plazo que no se podía mover" },
  { icon: Layers,     value: "5 plataformas",     label: "Bajo gobernanza unificada" },
];

const sharedLayers = [
  "Design Tokens",
  "Tono y voz",
  "Estándares de interacción",
  "Flujo de trabajo estandarizado",
];

/** Canales que siguen los lineamientos después del sitio público */
const nextChannels = [
  { name: "Portal afiliados",     pending: false },
  { name: "Portal beneficiarios", pending: false },
  { name: "App móvil",            pending: false },
  { name: "Portal empleadores",   pending: true  },
];

const stages = [
  { phase: "Investigación",                   actor: "UX/UI",                      minimum: "Síntesis de hallazgos documentada" },
  { phase: "Propuesta de diseño",             actor: "UX/UI",                      minimum: "Prototipo de alta fidelidad y componentes documentados" },
  { phase: "Revisión interna",                actor: "Líder de Diseño",                 minimum: "Visto bueno y aprobación, según el alcance, antes de presentar" },
  { phase: "Presentación a stakeholder",      actor: "Líder de Diseño · UX/UI",         minimum: "Hallazgos y prototipo, con las decisiones argumentadas" },
  { phase: "Implementación y revisión final", actor: "Desarrollo · UX · Analista", minimum: "Handoff completo; experiencia y reglas de negocio revisadas" },
  { phase: "Análisis post-lanzamiento",       actor: "Líder de Diseño · UX/UI",         minimum: "Informe de hallazgos con mejoras priorizadas, una semana después" },
];

const stageColumns = "minmax(0,1.3fr) minmax(0,1fr) minmax(0,2fr)";

const outcomes = [
  { title: "Decisiones con evidencia", body: "Cada propuesta llega a stakeholders con hallazgos y prototipo, y con la decisión argumentada." },
  { title: "Menos iteraciones innecesarias", body: "Los mínimos definen cuándo se avanza y cuándo se vuelve atrás, en lugar de rondas de cambios por preferencia." },
  { title: "Aprender después del lanzamiento", body: "El uso se revisa una semana después y otra vez meses más tarde." },
];

const otherProjects = [
  { title: "Proyecto 311 — Digitalización de trámites", body: "Un proyecto de alta complejidad y largo alcance. Bajo una restricción de tiempo no negociable, apliqué la componentización del sistema para entregar los flujos pendientes en bastante menos tiempo de diseño, sin perder criterio de diseño ni la coherencia con el sistema." },
  { title: "Simplicidad — Tono y voz", body: "A través de la gestión y coordinación con distintas áreas, lideré la construcción del manual de tono y voz base con el que hoy trabajan los equipos para comunicarse con los usuarios." },
];

const skills = ["Liderazgo UX", "Arquitectura de información", "Gobernanza de diseño", "Diseño de procesos", "Gestión de stakeholders", "Sistemas de diseño", "Design Tokens", "UX Writing", "Desarrollo de equipo"];

/** Menú del home único, por tarea (tal como se ve en el sitio público) */
const taskMenu = ["Productos de ahorro", "Trámites", "Servicios en línea", "¿Por qué AFP Modelo?", "Reforma previsional"];

const HEADER_DARK = "#1C1C1C";
const HEADER_GREEN = "#78BE20";

// ─── PIEZAS ───────────────────────────────────────────────────────────────────

/** Bloque del caso: antetítulo, título opcional y contenido */
function CaseSection({ label, title, muted = false, children }: { label: string; title?: string; muted?: boolean; children: ReactNode }) {
  return (
    <div className={`px-8 lg:px-12 py-12 border-t border-border ${muted ? "bg-muted/40" : ""}`}>
      <div style={{ maxWidth: "48rem", marginLeft: "auto", marginRight: "auto" }}>
        <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">{label}</p>
        {title && (
          <h2
            className="text-foreground mb-6 leading-tight"
            style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.02em", fontSize: "clamp(1.5rem, 2.5vw, 1.875rem)", lineHeight: 1.25 }}
          >
            {title}
          </h2>
        )}
      </div>
      {children}
    </div>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className="space-y-4 text-lg text-foreground/70 leading-relaxed" style={{ maxWidth: "48rem", marginLeft: "auto", marginRight: "auto" }}>{children}</div>;
}

/** Contenedor de un esquema, con su leyenda */
function Diagram({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure style={{ margin: "2.5rem auto 0", maxWidth: "64rem" }}>
      <div className="rounded-xl border border-border bg-card" style={{ padding: "clamp(1.25rem, 3vw, 2rem)" }}>
        {children}
      </div>
      <figcaption
        className="text-sm text-foreground/60 leading-relaxed text-center"
        style={{ marginTop: "1rem", marginLeft: "auto", marginRight: "auto", maxWidth: "48rem" }}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

const smallCaps: CSSProperties = { fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" };

/** Esquema: de tres homes por tipo de usuario a un home con menú por tarea */
function ArchitectureDiagram({ isMobile }: { isMobile: boolean }) {
  const Arrow = isMobile ? ArrowDown : ArrowRight;
  return (
    <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0,1fr) auto minmax(0,1fr)", gap: "20px", alignItems: "center" }}>
      {/* Antes */}
      <div>
        <p style={{ ...smallCaps, color: "#A32D2D", marginBottom: "10px" }}>Antes · 3 homes</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "8px" }}>
          {["Afiliados", "Pensionados", "Empleadores"].map((home) => (
            <div key={home} className="rounded-lg border border-border" style={{ background: "var(--background-3)", padding: "10px" }}>
              <p className="text-foreground" style={{ fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>{home}</p>
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    height: "6px",
                    borderRadius: "3px",
                    marginBottom: "5px",
                    width: i % 2 === 0 ? "100%" : "70%",
                    background: i < 2 ? "rgba(163,45,45,0.35)" : "color-mix(in srgb, var(--foreground) 12%, transparent)",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <p className="text-foreground/60" style={{ fontSize: "12px", lineHeight: 1.5, marginTop: "10px" }}>
          Contenido repetido en cada home. La mayor parte del uso se concentraba en solo dos secciones.
        </p>
      </div>

      <div className="flex items-center justify-center" aria-hidden="true">
        <Arrow className="w-5 h-5 text-primary" />
      </div>

      {/* Después */}
      <div>
        <p className="text-primary" style={{ ...smallCaps, marginBottom: "10px" }}>Hoy · 1 home</p>
        <div className="rounded-lg border border-border" style={{ background: "var(--background-3)", padding: "10px" }}>
          <div className="flex flex-wrap" style={{ gap: "4px", marginBottom: "10px" }}>
            {taskMenu.map((item) => (
              <span key={item} className="rounded-full border border-primary/30 text-primary" style={{ fontSize: "10px", padding: "2px 8px", background: "rgba(107,79,140,0.08)" }}>
                {item}
              </span>
            ))}
          </div>
          {[0, 1].map((i) => (
            <div key={i} style={{ height: "6px", borderRadius: "3px", marginBottom: "5px", width: i === 0 ? "100%" : "70%", background: "rgba(107,79,140,0.35)" }} />
          ))}
          <p className="text-foreground/60" style={{ fontSize: "11px", marginTop: "8px" }}>Contenido perfilado para afiliados, pensionados y empleadores</p>
        </div>
        <p className="text-foreground/60" style={{ fontSize: "12px", lineHeight: 1.5, marginTop: "10px" }}>
          Un solo home, con el menú organizado por lo que la persona viene a hacer.
        </p>
      </div>
    </div>
  );
}

/** Esquema: el header en escritorio, tablet y celular, antes y hoy */
function HeaderDiagram() {
  const devices = [
    { name: "Escritorio", width: "100%" },
    { name: "Tablet",     width: "72%" },
    { name: "Celular",    width: "44%" },
  ];
  const rows = [
    { label: "Antes", labelColor: "#A32D2D", colors: [HEADER_DARK, HEADER_GREEN, HEADER_GREEN] },
    { label: "Hoy",   labelColor: "var(--primary)", colors: [HEADER_DARK, HEADER_DARK, HEADER_DARK] },
  ];
  return (
    <div className="space-y-6">
      {rows.map((row) => (
        <div key={row.label}>
          <p style={{ ...smallCaps, color: row.labelColor, marginBottom: "10px" }}>{row.label}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "12px", alignItems: "end" }}>
            {devices.map((device, i) => (
              <div key={device.name} className="flex flex-col items-center">
                <div className="rounded-lg border border-border overflow-hidden" style={{ width: device.width, background: "var(--background-3)" }}>
                  <div style={{ height: "14px", background: row.colors[i], display: "flex", alignItems: "center", padding: "0 6px" }}>
                    <span style={{ width: "14px", height: "6px", borderRadius: "2px", background: i === 0 || row.colors[i] === HEADER_DARK ? HEADER_GREEN : "#FFFFFF" }} />
                  </div>
                  <div style={{ height: "40px" }} />
                </div>
                <span className="text-foreground/60" style={{ fontSize: "11px", marginTop: "6px" }}>{device.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Esquema: los lineamientos parten en el sitio público y siguen en los demás canales */
function ChannelsDiagram({ isMobile }: { isMobile: boolean }) {
  const Arrow = isMobile ? ArrowDown : ArrowRight;
  return (
    <div>
      <p className="text-primary" style={{ ...smallCaps, marginBottom: "10px" }}>Lineamientos compartidos</p>
      <div className="flex flex-wrap gap-2" style={{ marginBottom: "20px" }}>
        {sharedLayers.map((l) => (
          <span key={l} className="text-xs px-3 py-1.5 rounded-full border text-primary border-primary/30" style={{ background: "rgba(107,79,140,0.08)" }}>
            {l}
          </span>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0,1fr) auto minmax(0,1.6fr)", gap: "16px", alignItems: "center" }}>
        <div className="rounded-xl border border-primary/40 text-center" style={{ background: "rgba(107,79,140,0.08)", padding: "20px 16px" }}>
          <p className="text-sm font-bold uppercase tracking-wide text-foreground/75">Sitio público</p>
          <p className="text-primary" style={{ ...smallCaps, marginTop: "6px" }}>Primer canal con los nuevos lineamientos</p>
        </div>
        <div className="flex items-center justify-center" aria-hidden="true">
          <Arrow className="w-5 h-5 text-primary" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {nextChannels.map((c) => (
            <div
              key={c.name}
              className="rounded-xl flex flex-col items-center justify-center text-center"
              style={{ background: "var(--background-3)", padding: "14px 10px", opacity: c.pending ? 0.6 : 1, minHeight: "72px" }}
            >
              <span className="text-xs font-bold uppercase tracking-wide text-foreground/75 leading-tight">{c.name}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ marginTop: "4px", color: c.pending ? "var(--foreground-muted)" : "var(--primary)" }}>
                {c.pending ? "UI Kit propio pendiente" : "UI Kit propio"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PÁGINA ───────────────────────────────────────────────────────────────────

export function GovernancePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-12 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Volver */}
            <button
              onClick={() => window.history.back()}
              style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "var(--foreground-muted)", background: "none", border: "none", cursor: "pointer", marginBottom: "2rem", padding: "0" }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.textDecoration = "underline"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "var(--foreground-muted)"; e.currentTarget.style.textDecoration = "none"; }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver</span>
            </button>

            <div className="bg-card border border-border rounded-3xl overflow-hidden">

              {/* ── HERO ── */}
              <div className="grid lg:grid-cols-2">
                <div className="aspect-[4/3] lg:aspect-auto overflow-hidden" style={{ background: "var(--background-3)" }}>
                  <img
                    src="/afp-portada.webp"
                    alt="Esquema genérico del design system de AFP Modelo: fundamentos, componentes y productos, en una tablet y un celular"
                    className="w-full h-full object-contain"
                    loading="eager"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
                    Design Leadership · Gobernanza · Transformación organizacional
                  </p>
                  <h1 className="text-3xl lg:text-4xl text-foreground mb-5 leading-tight" style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.02em" }}>
                    Del maquetado a la gobernanza de diseño en una AFP
                  </h1>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-6 w-fit" style={{ background: "var(--background-3)", color: "var(--primary)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    UX Manager → Líder de Diseño — Servicios financieros regulados · 2024 – presente
                  </span>
                  <p className="text-foreground/60 leading-relaxed mb-6">
                    El cargo no existía. Instalé el flujo de trabajo y los mínimos de calidad del equipo y un sistema compartido para cinco plataformas, y apliqué esa metodología en el rediseño del sitio público.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-muted border border-border text-foreground/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── MÉTRICAS ── */}
              <div className="px-8 lg:px-12 py-12 border-t border-border bg-muted/40">
                <p className="text-xs font-medium tracking-widest uppercase text-primary mb-8">Resultados medibles</p>
                <div className="grid md:grid-cols-3 gap-6">
                  {metrics.map((m, i) => {
                    const Icon = m.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="rounded-2xl p-6 border border-border hover:border-primary/30 transition-colors"
                        style={{ background: "var(--background-3)" }}
                      >
                        <Icon className="w-6 h-6 text-primary mb-4 opacity-60" />
                        <p className="text-3xl text-foreground mb-2" style={{ fontFamily: "var(--font-serif)" }}>{m.value}</p>
                        <p className="text-sm text-foreground/55 leading-relaxed">{m.label}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* ── PUNTO DE PARTIDA ── */}
              <CaseSection label="El punto de partida">
                <Prose>
                  <p>
                    El área de diseño era un servicio de maquetación: tres personas que ejecutaban instrucciones, sin autoridad sobre las decisiones y sin nadie responsable de la coherencia entre productos. Con el tiempo, el equipo pasó de tres a cinco personas.
                  </p>
                  <p>
                    CX definía los textos. Los stakeholders pedían cambios por preferencia. Desarrollo editaba lo que no le convenía. Y el único control de calidad era verificar que el flujo existiera, no que funcionara bien para el usuario.
                  </p>
                </Prose>
              </CaseSection>

              {/* ── DECISIÓN 1 ── */}
              <CaseSection label="Decisión 1" title="Avanzar con mínimos exigibles, no por preferencia" muted>
                <Prose>
                  <p>
                    Diseñé el flujo de trabajo del equipo desde cero, con un mínimo exigible en cada etapa antes de pasar a la siguiente. Eso evita rondas de cambios sin fundamento y deja claro quién decide, con qué criterio y en qué momento.
                  </p>
                </Prose>

                <div style={{ maxWidth: "64rem", marginLeft: "auto", marginRight: "auto" }}>
                {/* Antes / Hoy */}
                <div className="grid md:grid-cols-2 gap-4" style={{ marginTop: "2rem", marginBottom: "1.5rem" }}>
                  <div className="rounded-xl" style={{ background: "rgba(163,45,45,0.07)", padding: "16px 20px" }}>
                    <p className="text-xs uppercase tracking-wider" style={{ fontWeight: 700, marginBottom: "4px", color: "#A32D2D" }}>Antes</p>
                    <p className="text-sm text-foreground/60 leading-relaxed">Cambios por preferencia y retrabajo reactivo. Un proceso estándar tomaba meses.</p>
                  </div>
                  <div className="rounded-xl" style={{ background: "rgba(107,79,140,0.07)", padding: "16px 20px" }}>
                    <p className="text-xs uppercase tracking-wider text-primary" style={{ fontWeight: 700, marginBottom: "4px" }}>Hoy</p>
                    <p className="text-sm text-foreground/60 leading-relaxed">Decisiones argumentadas y ciclos de revisión definidos. Un proceso estándar toma semanas.</p>
                  </div>
                </div>

                {/* Secuencia */}
                <div className="rounded-xl border border-border bg-card" style={{ overflow: "hidden" }}>
                  {!isMobile && (
                    <div style={{ display: "grid", gridTemplateColumns: stageColumns, gap: "16px", padding: "10px 20px", background: "var(--background-3)", fontSize: "9px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "color-mix(in srgb, var(--foreground) 45%, transparent)" }}>
                      <span style={{ paddingLeft: "36px" }}>Etapa</span>
                      <span>Responsable</span>
                      <span>Mínimo exigible</span>
                    </div>
                  )}
                  {stages.map((stage, i) => (
                    <div
                      key={stage.phase}
                      style={{
                        display: "grid",
                        gridTemplateColumns: isMobile ? "1fr" : stageColumns,
                        gap: isMobile ? "4px" : "16px",
                        alignItems: "center",
                        padding: "14px 20px",
                        borderTop: !isMobile || i > 0 ? "1px solid var(--border)" : "none",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full border border-border text-primary flex items-center justify-center shrink-0" style={{ background: "var(--background-3)", fontSize: "11px", fontWeight: 600 }}>{i + 1}</span>
                        <span className="text-sm font-semibold text-foreground">{stage.phase}</span>
                      </div>
                      <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--primary)", margin: isMobile ? "0 0 0 36px" : 0 }}>{stage.actor}</p>
                      <p style={{ fontSize: "12px", lineHeight: 1.5, margin: isMobile ? "0 0 0 36px" : 0, color: "color-mix(in srgb, var(--foreground) 60%, transparent)" }}>
                        {isMobile && <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "color-mix(in srgb, var(--foreground) 45%, transparent)" }}>Mínimo · </span>}
                        {stage.minimum}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 flex-wrap" style={{ marginTop: "16px" }}>
                  <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "4px", background: "rgba(80,160,120,0.1)", border: "1px solid rgba(80,160,120,0.3)", color: "#3B8060" }}>✓ Cumple el mínimo → avanza</span>
                  <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "4px", background: "rgba(180,80,80,0.08)", border: "1px solid rgba(180,80,80,0.3)", color: "#A03030" }}>↩ No lo cumple → vuelve a la etapa anterior, con observaciones acordadas</span>
                </div>

                {/* Qué cambió para el producto */}
                <p className="text-xs font-medium tracking-widest uppercase text-primary" style={{ marginTop: "40px", marginBottom: "16px" }}>Qué cambió para el producto</p>
                <div className="grid md:grid-cols-3 gap-4">
                  {outcomes.map((o, i) => (
                    <motion.div
                      key={o.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="rounded-2xl border border-border transition-colors"
                      style={{ background: "var(--background-3)", padding: "24px" }}
                    >
                      <p className="text-sm font-medium text-foreground" style={{ marginBottom: "8px" }}>{o.title}</p>
                      <p style={{ fontSize: "12px", lineHeight: 1.6, color: "color-mix(in srgb, var(--foreground) 60%, transparent)" }}>{o.body}</p>
                    </motion.div>
                  ))}
                </div>
                </div>
              </CaseSection>

              {/* ── DECISIÓN 2 ── */}
              <CaseSection label="Decisión 2" title="Un sistema compartido para cinco plataformas, empezando por el sitio público">
                <Prose>
                  <p>
                    Estandaricé los entregables, establecí el tono y voz y construí los design tokens que hoy comparten las cinco plataformas del ecosistema digital. Cada plataforma tiene sus propios usuarios y alcances técnicos, así que cada una arma su UI Kit a partir de los mismos lineamientos.
                  </p>
                  <p>
                    El sitio público fue el primer diseño con los nuevos lineamientos. Desde ahí, cada canal que se rediseña toma ese mismo estilo, y hoy estoy preparando el design system para trabajar con IA.
                  </p>
                </Prose>
                <Diagram caption="Esquema: los lineamientos compartidos parten en el sitio público y siguen en los demás canales, cada uno con su UI Kit.">
                  <ChannelsDiagram isMobile={isMobile} />
                </Diagram>
              </CaseSection>

              {/* ── DECISIÓN 3 ── */}
              <CaseSection label="La metodología aplicada" title="El rediseño del sitio público, etapa por etapa" muted>
                <Prose>
                  <p>
                    El rediseño del sitio público fue una aplicación completa de esta forma de trabajar. Lo lideré junto a otro integrante del equipo de diseño, y siguió las mismas etapas y mínimos de cualquier proyecto.
                  </p>
                  <p>
                    En la investigación, el análisis de uso mostró que la mayor parte de la interacción se concentraba en solo dos secciones, y que las personas no encontraban información que sí existía en el sitio. Con esos hallazgos, la propuesta fue consolidar los tres homes, uno por tipo de usuario, en uno solo con contenido perfilado y un menú organizado por tarea.
                  </p>
                </Prose>
                <CaseFigure
                  sideBySide
                  zoomable
                  images={[
                    { src: "/image/afp-home-antes.webp", alt: "Home anterior del sitio público de AFP Modelo completo, con pestañas separadas para afiliados, pensionados y empleadores", width: 1340, height: 4312 },
                    { src: "/image/afp-home-despues.webp", alt: "Home actual del sitio público de AFP Modelo completo, con un solo menú organizado por tarea", width: 1340, height: 3775 },
                  ]}
                  caption="El home completo del sitio público, antes y después del rediseño: de tres pestañas por tipo de usuario a un menú por tarea, y el cuerpo del home reorganizado. Capturas del sitio publicado."
                />
                <Diagram caption="Esquema de la arquitectura del home, antes y después del rediseño.">
                  <ArchitectureDiagram isMobile={isMobile} />
                </Diagram>

                <div style={{ marginTop: "3rem" }}>
                  <Prose>
                    <p>
                      El análisis también mostraba una inconsistencia importante entre escritorio y celular. Antes, el header pasaba a verde en tablet y celular; con el nuevo estilo se mantiene negro en todos los tamaños.
                    </p>
                  </Prose>
                </div>
                <Diagram caption="Esquema del header en escritorio, tablet y celular, antes y con el nuevo estilo.">
                  <HeaderDiagram />
                </Diagram>

                <div style={{ marginTop: "3rem" }}>
                  <Prose>
                    <p>
                      En el análisis post-lanzamiento, meses después, volví a revisar el uso con mapas de calor y analítica de comportamiento: la gente ya no depende del menú para llegar a lo que necesita, y bajaron las sesiones en que alguien volvía atrás casi de inmediato. Los datos también me muestran dónde mejorar en la próxima iteración.
                    </p>
                  </Prose>
                </div>
              </CaseSection>

              {/* ── OTROS PROYECTOS ── */}
              <CaseSection label="El mismo marco en otros proyectos">
                <div className="space-y-6" style={{ maxWidth: "48rem", marginLeft: "auto", marginRight: "auto" }}>
                  {otherProjects.map((p) => (
                    <div key={p.title} style={{ borderLeft: "2px solid color-mix(in srgb, var(--primary) 40%, transparent)", paddingLeft: "1.25rem" }}>
                      <p className="text-sm font-semibold text-foreground mb-1">{p.title}</p>
                      <p className="text-sm text-foreground/60 leading-relaxed">{p.body}</p>
                    </div>
                  ))}
                  <p className="text-sm text-foreground/40 italic">También se ha aplicado en confirmación de datos de contacto, trámites y servicios en línea, entre otros.</p>
                </div>
              </CaseSection>

              {/* ── LO QUE APRENDÍ ── */}
              <CaseSection label="Lo que aprendí" muted>
                <p className="text-lg text-foreground/60 leading-relaxed mb-4" style={{ maxWidth: "48rem", marginLeft: "auto", marginRight: "auto" }}>
                  Entrar a una organización sin rol de diseño definido significa que nadie sabe exactamente qué esperar de ti, y que tienes que demostrarlo con cada decisión. Lo más difícil no fue construir el sistema: fue construir la convicción, dentro del equipo y hacia arriba, de que el diseño tiene criterio propio y que ese criterio mejora los productos.
                </p>
                <p className="text-lg text-foreground/50 leading-relaxed italic" style={{ fontFamily: "var(--font-serif)", maxWidth: "48rem", marginLeft: "auto", marginRight: "auto", borderLeft: "2px solid var(--primary)", paddingLeft: "1.25rem" }}>
                  Lo más valioso que dejé instalado no es el UI Kit ni los tokens: es un equipo que hoy llega con argumentos a cada presentación.
                </p>
              </CaseSection>

              {/* ── CTA ── */}
              <div className="px-8 lg:px-12 py-12 border-t border-border">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <p className="text-lg font-medium text-foreground mb-1" style={{ fontFamily: "var(--font-serif)" }}>
                      ¿Te interesa saber más sobre este proyecto?
                    </p>
                    <p className="text-sm text-foreground/45">Contáctame y hablemos</p>
                  </div>
                  <Button variant="outline" className="group/btn" style={{ borderColor: "var(--border)" }} asChild>
                    <Link to="/contacto">
                      Contactar
                      <ArrowUpRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>

            </div>

            {/* Volver (abajo) */}
            <button
              onClick={() => window.history.back()}
              style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "var(--foreground-muted)", background: "none", border: "none", cursor: "pointer", marginTop: "1.5rem", padding: "0" }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.textDecoration = "underline"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "var(--foreground-muted)"; e.currentTarget.style.textDecoration = "none"; }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver</span>
            </button>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
