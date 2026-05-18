import { Routes, Route, Navigate } from "react-router-dom";
import LoadingIntro from "./components/LoadingIntro";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Platform from "./pages/Platform";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <LoadingIntro />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="platform" element={<Platform />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="about" element={<About />} />
          {/* Team page withdrawn at client request (Marcus, May 2026) — redirect
              stale links to /about. Team.tsx + sections/team/* kept for restore. */}
          <Route path="team" element={<Navigate to="/about" replace />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
