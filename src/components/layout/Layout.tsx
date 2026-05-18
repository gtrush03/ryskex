import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import PageTransition from "../PageTransition";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <div className="outer-frame min-h-screen relative">
        {/* Header floats at viewport top — outside inner-card so the 24px frame
            margin above doesn't show through. */}
        <Header />
        <div className="inner-card relative">
          <main>
            <PageTransition>
              <Outlet />
            </PageTransition>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
