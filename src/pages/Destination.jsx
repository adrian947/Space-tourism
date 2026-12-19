import React from "react";
import { data } from "../data";
import { Eyebrow } from "../components/Eyebrow";
import { Picture } from "../components/Picture";
import { useTabs } from "../hooks/useTabs";

const { destinations } = data;

export const Destination = () => {
  const [index, setIndex, onKeyDown] = useTabs(destinations.length);
  const current = destinations[index];

  return (
    <section className='page destination-page'>
      <Eyebrow number='01'>Pick your destination</Eyebrow>

      <div className='destination'>
        {/* All planets are stacked: the active one loads first, the rest lazily
            in the background so switching tabs is instant and cross-fades. */}
        <div className='destination__visual'>
          {destinations.map((d, i) => (
            <Picture
              key={d.name}
              src={d.images.png}
              width={d.images.width}
              height={d.images.height}
              alt={i === index ? `Planet ${d.name}` : ""}
              priority={i === 0}
              className={`destination__planet ${i === index ? "is-active" : ""}`}
            />
          ))}
        </div>

        <div className='destination__content'>
          <div className='destination__tabs' role='tablist' aria-label='Destinations'>
            {destinations.map((d, i) => (
              <button
                key={d.name}
                type='button'
                role='tab'
                id={`dest-tab-${i}`}
                aria-selected={i === index}
                aria-controls='dest-panel'
                tabIndex={i === index ? 0 : -1}
                className={`tab ${i === index ? "is-active" : ""}`}
                onClick={() => setIndex(i)}
                onKeyDown={onKeyDown}
              >
                {d.name}
              </button>
            ))}
          </div>

          <article
            id='dest-panel'
            role='tabpanel'
            aria-labelledby={`dest-tab-${index}`}
            className='destination__info reveal'
            key={current.name}
          >
            <h2 className='destination__name'>{current.name}</h2>
            <p className='body-text destination__desc'>{current.description}</p>

            <dl className='destination__stats'>
              <div>
                <dt className='label'>Avg. distance</dt>
                <dd className='destination__value'>{current.distance}</dd>
              </div>
              <div>
                <dt className='label'>Est. travel time</dt>
                <dd className='destination__value'>{current.travel}</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
};
