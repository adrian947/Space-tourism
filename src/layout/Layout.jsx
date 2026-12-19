import React, { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../components/Header";

const PAGES = ["destination", "crew", "technology"];

const Layout = () => {
  const { pathname } = useLocation();
  const segment = pathname.split("/")[1].toLowerCase();
  const page = PAGES.includes(segment) ? segment : "home";
  const ref = useRef(null);

  // Subtle pointer parallax on background + stars (mouse users only, motion allowed)
  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    )
      return undefined;

    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--py", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Leave warp mode once the new page has mounted: stars decelerate back
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("warp")) return undefined;
    const id = requestAnimationFrame(() => root.classList.remove("warp"));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div className={`app app--${page}`} ref={ref}>
      <div className='app__bg' aria-hidden='true' />
      <div className='stars' aria-hidden='true'>
        <span className='stars__layer stars__layer--sm' />
        <span className='stars__layer stars__layer--md' />
        <span className='stars__layer stars__layer--lg' />
      </div>

      <a href='#main' className='skip-link'>
        Skip to content
      </a>
      <Header />

      <main id='main' className='app__main' key={page}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
