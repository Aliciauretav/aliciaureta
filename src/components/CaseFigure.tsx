import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";

// Nota: el proyecto usa un CSS de Tailwind ya compilado (src/index.css), así que
// las utilidades que no aparecen en ese archivo se escriben como estilos en línea.

type CaseImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Ancho máximo de la imagen, para capturas verticales o que deben verse más pequeñas */
  maxWidth?: string;
};

type CaseFigureProps = {
  images: CaseImage[];
  caption: string;
  /** Las imágenes van lado a lado en escritorio y una bajo otra en móvil */
  sideBySide?: boolean;
  /** Permite ampliar la imagen al hacer clic */
  zoomable?: boolean;
};

function Lightbox({ image, onClose }: { image: CaseImage; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.8)", padding: "clamp(1rem, 4vw, 2.5rem)" }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar imagen ampliada"
        className="absolute w-10 h-10 rounded-full flex items-center justify-center text-white"
        style={{ top: "1rem", right: "1rem", background: "rgba(255,255,255,0.15)", border: "none", cursor: "pointer" }}
        autoFocus
      >
        <X className="w-5 h-5" />
      </button>
      <img
        src={image.src}
        alt={image.alt}
        className="rounded-xl"
        style={{ maxWidth: "100%", maxHeight: "100%", background: "#fff" }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export function CaseFigure({ images, caption, sideBySide = false, zoomable = false }: CaseFigureProps) {
  const [open, setOpen] = useState<CaseImage | null>(null);

  return (
    <figure style={{ margin: "2.5rem auto 0", maxWidth: "64rem" }}>
      <div
        className={sideBySide ? "grid md:grid-cols-2 gap-6 items-center" : "flex flex-col gap-6"}
      >
        {images.map((img) => {
          const picture = (
            <img
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="w-full block"
              style={{ height: "auto" }}
            />
          );
          return (
            <div
              key={img.src}
              className="rounded-xl overflow-hidden border border-border bg-card mx-auto w-full"
              style={img.maxWidth ? { maxWidth: img.maxWidth } : undefined}
            >
              {zoomable ? (
                <button
                  type="button"
                  onClick={() => setOpen(img)}
                  className="relative block w-full"
                  style={{ cursor: "zoom-in", padding: 0, border: "none", background: "none" }}
                  aria-label={`Ampliar imagen: ${img.alt}`}
                >
                  {picture}
                  <span
                    className="absolute inline-flex items-center gap-2 text-xs px-3 rounded-full border border-border bg-card"
                    style={{ bottom: "0.75rem", right: "0.75rem", paddingTop: "0.375rem", paddingBottom: "0.375rem", color: "var(--primary)" }}
                  >
                    <ZoomIn className="w-4 h-4" />
                    Ampliar
                  </span>
                </button>
              ) : (
                picture
              )}
            </div>
          );
        })}
      </div>
      <figcaption
        className="text-sm text-foreground/60 leading-relaxed text-center"
        style={{ marginTop: "1rem", marginLeft: "auto", marginRight: "auto", maxWidth: "48rem" }}
      >
        {caption}
      </figcaption>
      {open && <Lightbox image={open} onClose={() => setOpen(null)} />}
    </figure>
  );
}
