import React, { useEffect, useRef, useState } from "react";
import { data } from "../data";
import { Eyebrow } from "../components/Eyebrow";
import { Picture } from "../components/Picture";
import { useTabs } from "../hooks/useTabs";

const { crew } = data;
const AUTOPLAY_MS = 8000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Crew = () => {
  const [index, setIndex, onKeyDown] = useTabs(crew.length);
  const [paused, setPaused] = useState(prefersReducedMotion);
  const pointerX = useRef(null);
  const member = crew[index];

  // Autoplay; restarts whenever the slide changes so manual picks get a full cycle
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % crew.length), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, setIndex]);

  const go = (dir) => setIndex((i) => (i + dir + crew.length) % crew.length);

  const onPointerDown = (e) => {
    pointerX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (pointerX.current === null) return;
    const dx = e.clientX - pointerX.current;
    pointerX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <section className='page crew-page'>
      <Eyebrow number='02'>Meet your crew</Eyebrow>

      <div
        className={`crew ${paused ? "is-paused" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(prefersReducedMotion())}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPaused(prefersReducedMotion());
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        aria-roledescription='carousel'
      >
        <article
          id='crew-panel'
          role='tabpanel'
          aria-labelledby={`crew-tab-${index}`}
          aria-live={paused ? "polite" : "off"}
          className='crew__info reveal'
          key={member.name}
        >
          <h2>
            <span className='crew__role'>{member.role}</span>
            <span className='crew__name'>{member.name}</span>
          </h2>
          <p className='body-text crew__bio'>{member.bio}</p>
        </article>

        <div className='crew__dots' role='tablist' aria-label='Crew members'>
          {crew.map((c, i) => (
            <button
              key={c.name}
              type='button'
              role='tab'
              id={`crew-tab-${i}`}
              aria-selected={i === index}
              aria-controls='crew-panel'
              aria-label={c.name}
              tabIndex={i === index ? 0 : -1}
              className={`crew__dot ${i === index ? "is-active" : ""}`}
              style={{ "--autoplay": `${AUTOPLAY_MS}ms` }}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
            />
          ))}
        </div>

        <div className='crew__media'>
          {crew.map((c, i) => (
            <Picture
              key={c.name}
              src={c.images.png}
              width={c.images.width}
              height={c.images.height}
              alt={i === index ? c.name : ""}
              priority={i === 0}
              className={`crew__portrait ${i === index ? "is-active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
