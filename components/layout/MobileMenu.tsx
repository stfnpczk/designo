"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { navigation } from "@/data/navigation";
import { NavLink } from "@/components/layout/NavLink";

const PANEL_ID = "mobile-menu";
const TABLET_QUERY = "(min-width: 48rem)";

function setPageInert(inert: boolean) {
  for (const id of ["skip-link", "main-content", "site-footer"]) {
    document.getElementById(id)?.toggleAttribute("inert", inert);
  }
}

const bar =
  "origin-center transform-fill transition-[translate,rotate,scale,opacity] duration-300 ease-in-out motion-reduce:transition-none";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="20"
      viewBox="0 0 24 20"
      fill="currentColor"
      aria-hidden="true"
      className="overflow-visible text-black"
    >
      <rect
        y="0"
        width="24"
        height="4"
        className={`${bar} ${open ? "translate-y-2 scale-x-[1.17] rotate-45" : ""}`}
      />
      <rect y="8" width="24" height="4" className={`${bar} ${open ? "scale-x-0 opacity-0" : ""}`} />
      <rect
        y="16"
        width="24"
        height="4"
        className={`${bar} ${open ? "-translate-y-2 scale-x-[1.17] -rotate-45" : ""}`}
      />
    </svg>
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    const tablet = window.matchMedia(TABLET_QUERY);

    document.addEventListener("keydown", onKeyDown);
    tablet.addEventListener("change", close);
    document.body.style.overflow = "hidden";
    setPageInert(true);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      tablet.removeEventListener("change", close);
      document.body.style.overflow = "";
      setPageInert(false);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label="Menu"
        onClick={() => setOpen((value) => !value)}
        className="-m-2.5 grid size-11 cursor-pointer place-items-center"
      >
        <MenuIcon open={open} />
      </button>

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`absolute inset-x-0 top-24 h-dvh bg-black/50 transition-[opacity,backdrop-filter] duration-300 ${
          open ? "opacity-100 backdrop-blur-sm" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        inert={!open}
        className={`absolute inset-x-0 top-24 grid transition-[grid-template-rows,visibility] duration-500 ease-in-out motion-reduce:transition-none ${
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            id={PANEL_ID}
            aria-label="Main"
            className={`bg-black px-6 py-12 transition-[translate] duration-500 ease-in-out **:focus-visible:outline-white motion-reduce:transition-none ${
              open ? "translate-y-0" : "-translate-y-full"
            }`}
          >
            <ul className="flex flex-col gap-8">
              {navigation.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="nav-underline block w-fit text-2xl leading-6.25 tracking-[0.125rem] text-white uppercase"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
