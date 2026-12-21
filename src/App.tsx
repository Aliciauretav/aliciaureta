import { lazy, Suspense, type MouseEvent } from "react";
import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { HomePage } from "./pages/HomePage";
import { Toaster } from "./components/ui/sonner";
import { ErrorBoundary } from "./components/ErrorBoundary";

// Cada página interna se descarga solo cuando se visita, para que el home cargue más rápido.
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const GovernancePage = lazy(() => import("./pages/GovernancePage").then((m) => ({ default: m.GovernancePage })));
const WebAppDesignPage = lazy(() => import("./pages/WebAppDesignPage").then((m) => ({ default: m.WebAppDesignPage })));
const WebDesignPage = lazy(() => import("./pages/WebDesignPage").then((m) => ({ default: m.WebDesignPage })));
const AppDesignPage = lazy(() => import("./pages/AppDesignPage").then((m) => ({ default: m.AppDesignPage })));
const AudixPage = lazy(() => import("./pages/AudixPage").then((m) => ({ default: m.AudixPage })));
const AFPModeloPage = lazy(() => import("./pages/AFPModeloPage").then((m) => ({ default: m.AFPModeloPage })));
const RedVitalisPage = lazy(() => import("./pages/RedVitalisPage").then((m) => ({ default: m.RedVitalisPage })));
const CheckoutMarketplacePage = lazy(() => import("./pages/CheckoutMarketplacePage").then((m) => ({ default: m.CheckoutMarketplacePage })));
const WonderlustPage = lazy(() => import("./pages/WonderlustPage").then((m) => ({ default: m.WonderlustPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));

/**
 * Enlace para saltar al contenido. Con HashRouter un href="#..." cambiaría de página,
 * así que el foco se mueve al <main> por código.
 */
function SkipLink() {
  const skip = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const main = document.querySelector("main");
    if (!main) return;
    main.setAttribute("tabindex", "-1");
    main.focus();
  };
  return (
    <a href="#contenido" className="skip-link" onClick={skip}>
      Saltar al contenido
    </a>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <SkipLink />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sobre-mi" element={<AboutPage />} />
            <Route path="/proyectos/governance" element={<ErrorBoundary><GovernancePage /></ErrorBoundary>} />
            <Route path="/proyectos/web-app-design" element={<ErrorBoundary><WebAppDesignPage /></ErrorBoundary>} />
            <Route path="/proyectos/web-design" element={<ErrorBoundary><WebDesignPage /></ErrorBoundary>} />
            <Route path="/proyectos/app-design" element={<ErrorBoundary><AppDesignPage /></ErrorBoundary>} />
            <Route path="/proyectos/audix" element={<ErrorBoundary><AudixPage /></ErrorBoundary>} />
            <Route path="/proyectos/afp-modelo" element={<ErrorBoundary><AFPModeloPage /></ErrorBoundary>} />
            <Route path="/proyectos/red-vitalis" element={<ErrorBoundary><RedVitalisPage /></ErrorBoundary>} />
            <Route path="/proyectos/checkout-marketplace" element={<ErrorBoundary><CheckoutMarketplacePage /></ErrorBoundary>} />
            <Route path="/proyectos/wonderlust" element={<ErrorBoundary><WonderlustPage /></ErrorBoundary>} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <Toaster />
      </Router>
    </MotionConfig>
  );
}
