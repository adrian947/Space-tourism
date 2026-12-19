import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/shared/logo.svg";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/destination", label: "Destination" },
  { to: "/crew", label: "Crew" },
  { to: "/technology", label: "Technology" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close drawer on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll + Escape to close while the mobile drawer is open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.classList.add("no-scroll");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className='header'>
      <Link to='/' className='header__brand' aria-label='Space tourism home'>
        <img src={logo} alt='' width='48' height='48' className='header__logo' />
      </Link>

      <span className='header__line' aria-hidden='true' />

      <button
        type='button'
        className={`header__toggle ${open ? "is-open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls='primary-nav'
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`header__scrim ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden='true'
      />

      <nav
        id='primary-nav'
        className={`header__nav ${open ? "is-open" : ""}`}
        aria-label='Primary'
      >
        <ul className='header__list'>
          {links.map(({ to, label, end }, i) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `header__link ${isActive ? "is-active" : ""}`
                }
              >
                <span className='header__num'>0{i}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
