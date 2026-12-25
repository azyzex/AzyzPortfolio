import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Course } from "./components/Course";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Proof } from "./components/Proof";
import { SkillsTimeline } from "./components/SkillsTimeline";
import { lazy, Suspense } from "react";
import { useHashRoute, useRouteScroll } from "./utils/router";
import { useSmoothAnchors } from "./utils/smoothScroll";

// The project archive is a separate page (#/projects), so it is its own chunk.
const AllProjects = lazy(() => import("./components/AllProjects").then((mod) => ({ default: mod.AllProjects })));

export default function App() {
  const route = useHashRoute();
  useRouteScroll(route);
  useSmoothAnchors();

  return (
    <>
      <Header />
      <main>
        {route === "projects" ? (
          <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
            <AllProjects />
          </Suspense>
        ) : (
          <>
            <Hero />
            <About />
            <SkillsTimeline />
            <Projects />
            <Course />
            <Proof />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
