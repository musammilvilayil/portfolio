import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { MobileDock } from "./components/MobileDock";
import { ProjectSheet } from "./components/ProjectSheet";
import { projectBySlug } from "./data/projects";
import { startSmoothScroll } from "./lib/smooth";
import { About } from "./sections/About";
import { BrandMarquee } from "./sections/BrandMarquee";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Method } from "./sections/Method";
import { ProjectIndex } from "./sections/ProjectIndex";
import { SelectedWork } from "./sections/SelectedWork";
import { Services } from "./sections/Services";

const PARAM = "project";

function slugFromUrl() {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(PARAM);
}

/** The open project lives in the URL (?project=slug), so a case can be linked to and Back closes it. */
function useOpenProject() {
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    setSlug(slugFromUrl());
    const onPop = () => setSlug(slugFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const open = useCallback((next: string) => {
    const url = new URL(window.location.href);
    const wasOpen = url.searchParams.has(PARAM);
    url.searchParams.set(PARAM, next);
    url.hash = "";
    if (wasOpen) window.history.replaceState({ sheet: true }, "", url);
    else window.history.pushState({ sheet: true }, "", url);
    setSlug(next);
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.sheet) {
      window.history.back();
    } else {
      const url = new URL(window.location.href);
      url.searchParams.delete(PARAM);
      window.history.replaceState(null, "", url);
      setSlug(null);
    }
  }, []);

  return { project: projectBySlug(slug), open, close };
}

export default function App() {
  const { project, open, close } = useOpenProject();

  useEffect(() => startSmoothScroll(), []);

  useEffect(() => {
    document.title = project
      ? `${project.name} — Muhammad Musammil`
      : "Muhammad Musammil — Full-stack developer & web designer, Kerala";
  }, [project]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <BrandMarquee />
        <SelectedWork onOpen={open} />
        <ProjectIndex onOpen={open} />
        <Services onOpen={open} />
        <Method />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileDock />
      <ProjectSheet project={project} onClose={close} onNavigate={open} />
    </>
  );
}
