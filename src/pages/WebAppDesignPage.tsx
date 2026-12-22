import { useEffect, type ReactNode } from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { CaseFigure } from "../components/CaseFigure";
import { ArrowUpRight, ArrowLeft, TrendingUp, Users, BarChart3, Search, Layers, TestTube, Rocket, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const metrics = [
  { icon: TrendingUp, value: "−93%", label: "De 60 campos a 4 por cada involucrado en el proceso." },
  { icon: Users, value: "~20 personas", label: "Psicólogos, analistas de reclutamiento y de RRHH y KAM usan la plataforma para gestionar la base de unos 5.000 candidatos que mueve Teamwork." },
  { icon: BarChart3, value: "+3 pts", label: "En la percepción de experiencia de los usuarios internos de la plataforma, en una escala de 1 a 7." },
];

const process = [
  { step: "1", title: "Descubrir", icon: Search, desc: "Entrevistas con 5 usuarios de RRHH, selección y operaciones, y auditoría del sistema existente" },
  { step: "2", title: "Redefinir scope", icon: Layers, desc: "Detección de problema raíz en plataforma legada — decisión de ampliar el proyecto" },
  { step: "3", title: "Diseñar", icon: Eye, desc: "Arquitectura de información, prototipos Hi-Fi y UI Kit unificado para dos stacks tecnológicos" },
  { step: "4", title: "Validar", icon: TestTube, desc: "Pruebas de usabilidad moderadas, iteración y ajustes sobre el flujo real" },
  { step: "5", title: "Lanzar", icon: Rocket, desc: "Seguimiento post-lanzamiento y medición de resultados con KPIs del área" },
];

const quotes = [
  { text: "Es frustrante cuando ingreso todos los datos y la plataforma se pega o se cae.", author: "Analista de reclutamiento" },
  { text: "Mi trabajo es asegurarme de gestionar la avalancha de datos que enfrentamos todos los días.", author: "Analista de operaciones" },
];

const IMG = "/image/";

/** Bloque de texto del caso: antetítulo, título opcional y contenido */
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

export function WebAppDesignPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-12 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            <button
            onClick={() => window.history.back()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              color: "var(--foreground-muted)",
              background: "none",
              border: "none",
              cursor: "pointer",
              marginBottom: "2rem",
              padding: "0",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "var(--primary)";
              e.currentTarget.style.textDecoration = "underline";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "var(--foreground-muted)";
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver</span>
          </button>

            <div className="bg-card border border-border rounded-3xl overflow-hidden">

              {/* Hero */}
              <div className="grid lg:grid-cols-2">
                <div className="aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#E8F0F5]">
                  <img
                    src="/image/teamwork-cover.webp"
                    alt="Mockup de la plataforma de reclutamiento de Teamwork en una tablet y un celular"
                    className="w-full h-full object-cover"
                    loading="eager"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
                    Teamwork Chile · Product Design · RRHH · 2023–2024
                  </p>
                  <h1
                    className="text-3xl lg:text-4xl text-foreground mb-5 leading-tight"
                    style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.02em" }}
                  >
                    De 60 campos a 4: un sistema donde cada dato se ingresa una sola vez
                  </h1>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-4 w-fit" style={{ background: "var(--background-3)", color: "var(--primary)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    Diseñadora UX/UI · a cargo del diseño de producto end-to-end, de la investigación al UI kit
                  </span>
                  <p className="text-sm text-foreground/60 leading-relaxed mb-6">
                    Trabajé en el proyecto durante todo mi tiempo en Teamwork, de febrero de 2023 a junio de 2024; la plataforma siguió creciendo después.
                  </p>
                  <p className="text-foreground/60 leading-relaxed mb-6">
                    Teamwork reclutaba sobre planillas desconectadas, y cada persona del proceso reescribía 60 campos por candidato. Diseñé una plataforma integrada desde la solicitud de un proceso hasta la contratación, con una sola regla: el dato se ingresa una vez.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["UX Research", "Arquitectura de información", "Prototipado Hi-Fi", "Design System", "Validación con usuarios", "Low-code"].map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-muted border border-border text-foreground/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Métricas */}
              <div className="px-8 lg:px-12 py-12 border-t border-border bg-muted/40">
                <p className="text-xs font-medium tracking-widest uppercase text-primary mb-8">Métricas de impacto</p>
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
                        <p className="text-3xl text-foreground mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                          {m.value}
                        </p>
                        <p className="text-sm text-foreground/55 leading-relaxed">{m.label}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* El problema */}
              <CaseSection label="El problema">
                <Prose>
                  <p>Teamwork, empresa chilena de recursos humanos, operaba su reclutamiento sobre una red de planillas desconectadas. Los datos de cada candidato se ingresaban a mano varias veces: en selección, en operaciones y en RRHH, con formularios de 60 campos por cada involucrado.</p>
                  <p>Eso tenía tres costos: errores de tipeo que viajaban entre áreas, un proceso sin trazabilidad y horas que los reclutadores necesitaban para su trabajo real.</p>
                  <p>El desafío era digitalizar y centralizar el proceso completo, desde la solicitud de una búsqueda hasta el ingreso laboral del candidato contratado.</p>
                </Prose>
              </CaseSection>

              {/* Para quién */}
              <CaseSection label="Para quién" muted>
                <Prose>
                  <p>Cuatro perfiles con necesidades distintas dentro de un mismo flujo: psicólogos y analistas de reclutamiento, analistas de RRHH y KAM de operaciones. Entrevisté a 5 usuarios de estos perfiles y después validé los flujos con pruebas de usabilidad moderadas.</p>
                </Prose>
                <div className="grid md:grid-cols-2 gap-6" style={{ marginTop: "2rem", maxWidth: "64rem", marginLeft: "auto", marginRight: "auto" }}>
                  {quotes.map((q) => (
                    <blockquote key={q.author} style={{ borderLeft: "2px solid var(--primary)", paddingLeft: "1.25rem", borderRadius: 0 }}>
                      <p className="text-base text-foreground/70 leading-relaxed mb-2" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
                        "{q.text}"
                      </p>
                      <footer className="text-sm text-foreground/60">{q.author}</footer>
                    </blockquote>
                  ))}
                </div>
                <CaseFigure
                  images={[{ src: `${IMG}tw-01-user-personas.webp`, width: 1410, height: 716, alt: "Fichas de user personas de los perfiles de reclutamiento, RRHH y operaciones, con sus objetivos y frustraciones" }]}
                  caption="Perfiles construidos a partir de 5 entrevistas; las fotos son ilustrativas."
                />
              </CaseSection>

              {/* Proceso */}
              <CaseSection label="Proceso de diseño">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", maxWidth: "64rem", marginLeft: "auto", marginRight: "auto" }}>
                  {process.map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="rounded-2xl border border-border text-center bg-muted hover:border-primary/20 transition-colors" style={{ padding: "1.5rem" }}
                      >
                        <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 border border-border" style={{ background: "var(--background-3)" }}>
                          <Icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
                        </div>
                        <p className="text-sm font-medium text-foreground mb-2">{step.title}</p>
                        <p className="text-xs text-foreground/50 leading-relaxed">{step.desc}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </CaseSection>

              {/* Decisión 1 */}
              <CaseSection label="Decisión 1" title="El dato se ingresa una sola vez" muted>
                <Prose>
                  <p>La premisa de la plataforma fue que cada dato entra una vez y después cada persona ve lo que necesita cuando lo necesita, sin reescribir ni traspasar planillas entre áreas.</p>
                  <p>La diseñé con arquitectura modular para lanzar un MVP funcional y sumar módulos sin frenar el desarrollo. El primero fue el módulo de selección, sobre tres pilares: gestión de procesos, base de candidatos y asignación de candidatos a procesos. Un candidato descartado de un proceso quedaba disponible para otros, así que nadie volvía a perder sus datos entre búsquedas.</p>
                  <p>La arquitectura de información muestra el cambio. Antes, la plataforma tenía una sola rama, Selección masiva, con procesos, consulta de RUT y operaciones separados. La propuesta la ordena como Plataforma Teamwork, con Selección masiva y Selección profesional en paralelo, cada una con procesos, candidatos y selección, y cinco módulos comunes: consulta de RUT, validación del cliente, solicitud de vacante, gestión de transporte y asistencia y validación.</p>
                </Prose>
                <CaseFigure
                  sideBySide
                  images={[
                    { src: `${IMG}tw-02-arquitectura-existente.webp`, width: 1825, height: 709, alt: "Arquitectura de información existente: una sola rama de Selección masiva con procesos, consulta de RUT y operaciones separados" },
                    { src: `${IMG}tw-03-arquitectura-propuesta.webp`, width: 1489, height: 1065, alt: "Arquitectura de información propuesta: Plataforma Teamwork con Selección masiva y Selección profesional en paralelo y cinco módulos comunes" },
                  ]}
                  caption="Antes, una sola rama de selección masiva. Después, selección masiva y profesional con la misma estructura y cinco módulos comunes."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-04-postulacion-candidato.webp`, width: 2370, height: 3384, maxWidth: "560px", alt: "Formulario de postulación en el que el candidato completa su registro, en versión escritorio y celular" }]}
                  caption="El dato entra una sola vez y en el origen: el propio candidato completa su registro, en escritorio o en el celular."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-05-mvp-seleccion.webp`, width: 1410, height: 402, alt: "Pantallas del MVP del módulo de selección con procesos activos, candidatos habilitados y candidatos validados por el cliente" }]}
                  caption="MVP del módulo de selección: procesos activos, candidatos habilitados y candidatos validados por el cliente. Cada candidato se ingresa una vez con su RUT."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-06-flujo-candidato.webp`, width: 1410, height: 640, alt: "Diagrama de flujo del recorrido de un candidato, desde el ingreso con RUT hasta la validación o el descarte por el cliente" }]}
                  caption="El recorrido de un candidato: si existe, se reutiliza; si el cliente lo descarta, vuelve a quedar disponible para otros procesos."
                />
              </CaseSection>

              {/* Decisión 2 */}
              <CaseSection label="Decisión 2" title="Ampliar el alcance y asumir el retraso">
                <Prose>
                  <p>En la primera entrega apareció un problema de fondo. La plataforma antigua de solicitud de procesos no validaba datos, y la información se perdía al integrarse con el módulo nuevo. Al mismo tiempo, el área de selección se reestructuró y necesitaba trazabilidad completa para alimentar un Power BI con sus KPIs.</p>
                  <p>Decidí sumar el módulo de solicitud de procesos a la plataforma, aunque eso retrasara la entrega. Sin un dato válido desde el origen, simplificar la interfaz no iba a servir.</p>
                </Prose>
                <CaseFigure
                  images={[{ src: `${IMG}tw-07-solicitud-procesos.webp`, width: 560, height: 1180, maxWidth: "380px", alt: "Pantalla del módulo de solicitud de procesos con campos validados" }]}
                  caption="El módulo que se sumó con el pivote: la solicitud de procesos, con datos validados desde el origen."
                />
              </CaseSection>

              {/* Decisión 3 */}
              <CaseSection label="Decisión 3" title="Un UI kit para dos tecnologías" muted>
                <Prose>
                  <p>El equipo de infraestructura trabajaba con tecnologías Microsoft, así que parte del desarrollo debía hacerse en Power Apps y otra parte era desarrollo propio. Para que la experiencia se sintiera como un solo producto, creé una guía de estilo y un UI kit que cubría ambas tecnologías. Resolví desde la capa visual un problema de fragmentación técnica.</p>
                </Prose>
                <CaseFigure
                  images={[{ src: `${IMG}tw-08-reclutamiento-claro-oscuro.webp`, width: 728, height: 1292, maxWidth: "440px", alt: "Pantallas de reclutamiento en escritorio y móvil, en modo claro y modo oscuro, con el mismo lenguaje visual" }]}
                  caption="Un mismo lenguaje visual en escritorio y móvil, en modo claro y oscuro, para pantallas hechas en dos tecnologías."
                />
              </CaseSection>

              {/* Hallazgo */}
              <CaseSection label="Un hallazgo en el camino">
                <Prose>
                  <p>En el reclutamiento profesional, los psicólogos debían registrar entrevistas psicolaborales y entregar informes con la gráfica corporativa. De ahí nació un módulo que no estaba en el plan: registrar la evaluación en la plataforma y exportar el informe listo para el cliente.</p>
                </Prose>
                <CaseFigure
                  images={[{ src: `${IMG}tw-09-psicolaboral-formulario.webp`, width: 1026, height: 832, maxWidth: "760px", alt: "Formulario de evaluación psicolaboral con el gráfico de competencias del candidato" }]}
                  caption="La evaluación psicolaboral se registra en la plataforma, con el gráfico de competencias calculado al momento."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-10-psicolaboral-informe.webp`, width: 1026, height: 406, maxWidth: "760px", alt: "Informe psicolaboral exportado con la gráfica corporativa de Teamwork" }]}
                  caption="El informe sale listo para el cliente, con la gráfica corporativa de Teamwork."
                />
              </CaseSection>

              {/* Resultado */}
              <CaseSection label="Resultado" muted>
                <Prose>
                  <p>Una plataforma que cubre el flujo completo, de la solicitud a la contratación, donde cada involucrado pasó de 60 campos a 4. Incluye validación de datos en origen, trazabilidad por proceso, notificaciones en tiempo real, informe psicolaboral integrado, cuadro comparativo de candidatos para gestionar ternas, informe de referencias laborales, diseño responsive para trabajo en terreno y autenticación OTP.</p>
                </Prose>
                <CaseFigure
                  images={[{ src: `${IMG}tw-11-asistencia-validacion.webp`, width: 2400, height: 1249, alt: "Módulo de asistencia y validación para pasar lista, validar y bloquear candidatos por cliente, en escritorio y celular" }]}
                  caption="Operaciones pasa lista, valida y bloquea candidatos por cliente, desde el escritorio o en terreno."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-12-dashboard-contratacion.webp`, width: 2368, height: 2290, maxWidth: "760px", alt: "Dashboard de contratación con el estado de cada solicitud y contrato en un resumen" }]}
                  caption="La trazabilidad que pidió el área: el estado de cada solicitud y contrato en un solo resumen."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-13-informes-exportados.webp`, width: 1351, height: 889, alt: "Informes exportados desde la plataforma: cuadro comparativo de candidatos, informe psicolaboral y referencias laborales" }]}
                  caption="Cuadro comparativo para gestionar ternas, informe psicolaboral y referencias laborales, generados desde la plataforma."
                />
                <CaseFigure
                  images={[{ src: `${IMG}tw-14-prototipo-remuneraciones.webp`, width: 720, height: 521, maxWidth: "720px", alt: "Animación del prototipo de ingreso del contratado a remuneraciones, con su ficha completa y el envío a Softland" }]}
                  caption="El último paso del flujo: el ingreso del contratado a remuneraciones, con su ficha completa y el envío a Softland."
                />
                <CaseFigure
                  zoomable
                  images={[{ src: `${IMG}tw-15-flujo-general.webp`, width: 1410, height: 490, maxWidth: "720px", alt: "Diagrama del flujo completo de reclutamiento, de la solicitud a la contratación, con todas las plataformas involucradas" }]}
                  caption="El flujo completo, de la solicitud a la contratación, con todas las plataformas involucradas."
                />
              </CaseSection>

              {/* Lo que aprendí */}
              <CaseSection label="Lo que aprendí">
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed" style={{ maxWidth: "48rem", marginLeft: "auto", marginRight: "auto", fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
                  <p>La simplificación más grande de este proyecto no estuvo en la interfaz, sino en decidir dónde nace cada dato. Mientras la información entrara rota desde la solicitud, ninguna pantalla iba a arreglarla. Por eso ampliar el alcance fue la decisión de diseño más importante, aunque significara entregar más tarde. Volver fácil lo difícil a veces empieza por hacer el proyecto más grande.</p>
                  <p>Las pruebas moderadas con usuarios fueron las que me dieron confianza para recortar tanto: sin ellas, pasar a 4 campos habría sido una apuesta.</p>
                </div>
              </CaseSection>

              {/* CTA */}
              <div className="px-8 lg:px-12 py-12 border-t border-border bg-muted/40">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <p className="text-lg font-medium text-foreground" style={{ fontFamily: "var(--font-serif)" }}>
                    ¿Te interesa conversar sobre este proyecto?
                  </p>
                  <Button variant="outline" className="group/btn" style={{ borderColor: "var(--border)" }} asChild>
                    <Link to="/contacto">
                      Contactar
                      <ArrowUpRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>

            </div>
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
