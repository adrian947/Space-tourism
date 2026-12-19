import React from "react";
import { Link, useNavigate } from "react-router-dom";

const TITLE = "Space";
const WARP_MS = 750;

export const Home = () => {
  const navigate = useNavigate();

  // Explore = jump to hyperspace, then land on Destination
  const onExplore = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    document.documentElement.classList.add("warp");
    setTimeout(() => navigate("/destination"), WARP_MS);
  };

  return (
    <section className='page home'>
      <div className='home__copy'>
        <p className='home__eyebrow'>So, you want to travel to</p>
        <h1 className='home__title' aria-label={TITLE}>
          {TITLE.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i }} aria-hidden='true'>
              {ch}
            </span>
          ))}
        </h1>
        <p className='home__text'>
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>

      <Link to='/destination' className='explore' onClick={onExplore}>
        <span className='explore__orbit' aria-hidden='true' />
        <span className='explore__orbit explore__orbit--outer' aria-hidden='true' />
        <span className='explore__label'>Explore</span>
      </Link>
    </section>
  );
};
