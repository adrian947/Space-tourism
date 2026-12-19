import React from "react";
import { data } from "../data";
import { Eyebrow } from "../components/Eyebrow";
import { Picture } from "../components/Picture";
import { useTabs } from "../hooks/useTabs";

const { technology } = data;
const DESKTOP = "(min-width: 1200px)";

export const Technology = () => {
  const [index, setIndex, onKeyDown] = useTabs(technology.length);
  const current = technology[index];

  return (
    <section className='page tech-page'>
      <Eyebrow number='03'>
        Space launch 101
      </Eyebrow>

      <div className='tech'>
        {/* Art direction handled by <picture>: portrait on desktop, landscape below.
            No JS width checks, browser downloads only the variant it needs. */}
        <div className='tech__media'>
          {technology.map((t, i) => (
            <Picture
              key={t.name}
              src={t.images.landscape}
              width={768}
              height={310}
              art={[{ media: DESKTOP, src: t.images.portrait, width: 515, height: 527 }]}
              alt={i === index ? t.name : ""}
              priority={i === 0}
              className={`tech__image ${i === index ? "is-active" : ""}`}
            />
          ))}
        </div>

        <div className='tech__nav' role='tablist' aria-label='Technology'>
          {technology.map((t, i) => (
            <button
              key={t.name}
              type='button'
              role='tab'
              id={`tech-tab-${i}`}
              aria-selected={i === index}
              aria-controls='tech-panel'
              aria-label={t.name}
              tabIndex={i === index ? 0 : -1}
              className={`tech__btn ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <article
          id='tech-panel'
          role='tabpanel'
          aria-labelledby={`tech-tab-${index}`}
          className='tech__info reveal'
          key={current.name}
        >
          <p className='label tech__eyebrow'>The terminology…</p>
          <h2 className='tech__name'>{current.name}</h2>
          <p className='body-text tech__desc'>{current.description}</p>
        </article>
      </div>
    </section>
  );
};
