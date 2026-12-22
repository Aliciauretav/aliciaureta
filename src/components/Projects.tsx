import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Project = {
  id: string;
  href: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  metrics: { num: string; label: string }[];
  image: string;
  imageBg: string;
};

/** Trabajos profesionales: tarjetas grandes */
const professionalProjects: Project[] = [
  {
    id: "governance",
    href: "/proyectos/governance",
    category: "DESIGN LEADERSHIP · GOBERNANZA · TRANSFORMACIÓN ORGANIZACIONAL",
    title: "Construir UX desde cero en una organización que aún no sabía que lo necesitaba",
    description: "El cargo no existía. En dos años construí la gobernanza, los procesos y el criterio que le dieron al diseño un lugar real en la organización.",
    tags: ["Liderazgo UX", "Gobernanza de diseño", "Diseño de procesos", "Gestión de stakeholders", "Sistemas de diseño", "Design Tokens", "UX Writing", "Desarrollo de equipo"],
    metrics: [
      { num: "Menos tiempo", label: "De diseño en el Proyecto 311, con un plazo que no se podía mover" },
      { num: "5 plataformas", label: "Bajo gobernanza unificada" },
    ],
    image: "/afp-portada.webp",
    imageBg: "var(--background-3)",
  },
  {
    id: "teamwork",
    href: "/proyectos/web-app-design",
    category: "Teamwork Chile · Product Design · RRHH",
    title: "De 60 campos a 4: un sistema donde cada dato se ingresa una sola vez",
    description: "Teamwork reclutaba sobre planillas desconectadas. Diseñé una plataforma integrada desde la solicitud de un proceso hasta la contratación, con una sola regla: el dato se ingresa una vez.",
    tags: ["UX Research", "Arquitectura de información", "Prototipado Hi-Fi", "Design System", "Validación con usuarios", "Low-code"],
    metrics: [
      { num: "−93%", label: "Campos por persona en el proceso de contratación" },
      { num: "+3 pts", label: "Percepción de experiencia de los usuarios internos (sobre 7)" },
    ],
    image: "/image/teamwork-cover.webp",
    imageBg: "var(--background-3)",
  },
  {
    id: "dirplan",
    href: "/proyectos/web-design",
    category: "DIRPLAN · MOP · Consultoría UX/UI · Sector público",
    title: "Rediseñar un sitio institucional del Estado con restricciones reales y entrega en dos meses",
    description: "La Dirección de Planeamiento del Ministerio de Obras Públicas necesitaba migrar su sitio desde SharePoint a WordPress. Más que una migración técnica, era una oportunidad para resolver problemas de fondo.",
    tags: ["Consultoría externa", "UX Research", "Arquitectura de información", "Mobile First", "Sistema Gubernamental", "Accesibilidad WCAG"],
    metrics: [
      { num: "−65%", label: "Pasos para encontrar información clave" },
      { num: "88%", label: "Satisfacción en pruebas de usabilidad" },
    ],
    image: "/image/dirplan-cover.webp",
    imageBg: "var(--background-3)",
  },
];

/** Proyectos académicos del diplomado: tarjetas compactas */
const diplomaProjects: Pick<Project, "id" | "href" | "category" | "title" | "image" | "imageBg">[] = [
  {
    id: "red-vitalis",
    href: "/proyectos/red-vitalis",
    category: "Taller integrado · Business Case AI-Driven",
    title: "Red Vitalis: de una hipótesis cruda a un caso de negocio con evidencia",
    image: "/image/red-vitalis-cover.webp",
    imageBg: "var(--background-3)",
  },
  {
    id: "checkout-marketplace",
    href: "/proyectos/checkout-marketplace",
    category: "Experimentación, IA y validación de producto",
    title: "Checkout Marketplace: validar una hipótesis de costo con un test A/B",
    image: "/image/checkout-cover.webp",
    imageBg: "var(--background-3)",
  },
  {
    id: "wonderlust",
    href: "/proyectos/wonderlust",
    category: "Principios de interacción · Prototipado con IA",
    title: "Wonderlust: una bitácora de viajes diseñada con principios, no con intuición",
    image: "/image/wonderlust-cover.webp",
    imageBg: "var(--background-3)",
  },
];

const hideOnError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.display = "none";
};

export function Projects() {
  return (
    <section id="projects" className="px-6 lg:px-8" style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-primary" />
            <p className="text-xs font-medium tracking-widest uppercase text-primary">
              Proyectos destacados
            </p>
          </div>
          <h2
            className="text-4xl lg:text-5xl text-foreground mb-4"
            style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.02em" }}
          >
            Casos de éxito
          </h2>
          <p className="text-foreground/60 max-w-xl leading-relaxed">
            Una selección de proyectos que demuestran mi capacidad para resolver
            problemas complejos con soluciones claras y medibles.
          </p>
        </div>

        {/* Trabajos profesionales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {professionalProjects.map((project) => (
            <Link
              key={project.id}
              to={project.href}
              className="group flex flex-col bg-muted rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative"
              style={{ border: "1px solid var(--border)" }}
            >
              {/* Imagen — parte superior */}
              <div
                className="overflow-hidden"
                style={{ background: project.imageBg, aspectRatio: "16/9" }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  onError={hideOnError}
                />
              </div>

              {/* Info — parte inferior */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">
                  {project.category}
                </p>

                <h3
                  className="text-xl lg:text-2xl text-foreground mb-3 leading-tight"
                  style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.01em" }}
                >
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed mb-4 text-foreground/60">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1.5 rounded-full bg-background border border-border text-foreground/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Métricas */}
                <div className="flex gap-6 pt-4 border-t border-border mb-4 mt-auto">
                  {project.metrics.map((m) => (
                    <div key={m.num}>
                      <p
                        className="text-2xl font-bold leading-none text-foreground"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {m.num}
                      </p>
                      <p className="text-xs mt-1 leading-relaxed text-foreground/55">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                  Ver caso completo
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Formación: diplomado */}
        <div style={{ marginTop: "5rem" }}>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-primary" />
              <p className="text-xs font-medium tracking-widest uppercase text-primary">
                Proyectos académicos
              </p>
            </div>
            <h3
              className="text-foreground mb-3"
              style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.02em", fontSize: "clamp(1.5rem, 2.5vw, 1.875rem)", lineHeight: 1.25 }}
            >
              Diplomado en Estrategia de Producto en la Era de la IA
            </h3>
            <p className="text-foreground/60 max-w-xl leading-relaxed">
              FEN, Universidad de Chile · 2026
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {diplomaProjects.map((project) => (
              <Link
                key={project.id}
                to={project.href}
                className="group flex flex-col bg-muted rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                style={{ border: "1px solid var(--border)" }}
              >
                <div
                  className="overflow-hidden"
                  style={{ background: project.imageBg, aspectRatio: "16/9" }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    onError={hideOnError}
                  />
                </div>
                <div className="flex flex-col flex-1" style={{ padding: "1.25rem" }}>
                  <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">
                    {project.category}
                  </p>
                  <h4
                    className="text-lg text-foreground mb-4 leading-tight"
                    style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.01em" }}
                  >
                    {project.title}
                  </h4>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all mt-auto">
                    Ver proyecto
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
