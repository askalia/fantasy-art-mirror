import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { useState } from "react";

const NAV = [
  { to: "/", label: "Galerie" },
  { to: "/mon-histoire", label: "Mon histoire" },
  { to: "/contact", label: "Contact" },
  { to: "/boutique-et-commandes", label: "Boutique et commandes" },
  { to: "/actualites", label: "Actualités" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-30">
      <div className="max-w-6xl mx-auto px-6 pt-6 pb-2 flex items-center justify-between">
        <div className="flex gap-3 text-[var(--ink)]/70">
          <a href="https://www.facebook.com/ValFantasyArt" target="_blank" rel="noreferrer" aria-label="FacebookIcon as Facebook" className="hover:text-[var(--teal)] transition-colors">
            <FacebookIcon as Facebook size={18} />
          </a>
          <a href="https://www.instagram.com/valfantasy.art/" target="_blank" rel="noreferrer" aria-label="InstagramIcon as Instagram" className="hover:text-[var(--rose)] transition-colors">
            <InstagramIcon as Instagram size={18} />
          </a>
        </div>
        <Link to="/" className="font-script text-5xl md:text-6xl text-[var(--ink)] leading-none">
          ValFantasy
        </Link>
        <button onClick={() => setOpen(v => !v)} className="md:hidden p-2" aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className="hidden md:block w-16" />
      </div>
      <nav className="hidden md:flex justify-center gap-10 py-4 font-serif text-lg">
        {NAV.map(n => (
          <Link key={n.to} to={n.to} className="ink-link" activeProps={{ className: "ink-link active text-[var(--teal)]" }} activeOptions={{ exact: n.to === "/" }}>
            {n.label}
          </Link>
        ))}
      </nav>
      {open && (
        <nav className="md:hidden flex flex-col items-center gap-4 pb-4 font-serif text-lg bg-[var(--paper)]/90 backdrop-blur">
          {NAV.map(n => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="ink-link" activeProps={{ className: "ink-link active text-[var(--teal)]" }} activeOptions={{ exact: n.to === "/" }}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--ink)]/20 to-transparent" />
    </header>
  );
}
