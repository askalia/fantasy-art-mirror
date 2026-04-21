import { FacebookIcon as Facebook, InstagramIcon as Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--ink)]/15">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--ink)]/70">
        <p className="font-script text-2xl text-[var(--ink)]">ValFantasy</p>
        <p>© 2023 ValFantasy — Aquarelles & illustrations</p>
        <div className="flex gap-3">
          <a href="https://www.facebook.com/ValFantasyArt" target="_blank" rel="noreferrer" aria-label="FacebookIcon as Facebook" className="hover:text-[var(--teal)]"><Facebook size={18} /></a>
          <a href="https://www.instagram.com/valfantasy.art/" target="_blank" rel="noreferrer" aria-label="InstagramIcon as Instagram" className="hover:text-[var(--rose)]"><Instagram size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
