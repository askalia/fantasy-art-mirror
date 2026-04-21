import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Calendar, MapPin, ShoppingBag, Palette } from "lucide-react";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Actualités — ValFantasy" },
      { name: "description", content: "Ateliers aquarelle, marchés, expositions et boutiques où retrouver ValFantasy." },
      { property: "og:title", content: "Actualités — ValFantasy" },
      { property: "og:description", content: "Ateliers, marchés, expositions et points de vente." },
    ],
  }),
  component: ActuPage,
});

const POSTS = [
  { slug: "ateliers", title: "Ateliers", icon: Palette, date: "11 octobre 2024", excerpt: "Mes prochains ateliers aquarelle à St Mathieu de Tréviers, Viols le Fort et St Clément de Rivière." },
  { slug: "marches", title: "Marchés", icon: Calendar, date: "11 octobre 2024", excerpt: "Retrouvons-nous sur les prochains marchés de Noël autour du Pic Saint Loup." },
  { slug: "boutiques", title: "Boutiques", icon: ShoppingBag, date: "11 octobre 2024", excerpt: "La liste des boutiques où vous pouvez retrouver mes créations." },
  { slug: "expositions", title: "Expositions", icon: MapPin, date: "11 octobre 2024", excerpt: "Expositions en cours et passées." },
] as const;

function ActuPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full">
        <header className="text-center mb-12">
          <h1 className="font-serif text-5xl text-[var(--ink)]">Actualités</h1>
          <p className="mt-4 text-[var(--ink)]/70 italic">Suivez mes ateliers, marchés et expositions.</p>
        </header>
        <div className="grid sm:grid-cols-2 gap-6">
          {POSTS.map(p => {
            const Icon = p.icon;
            return (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group watercolor-card rounded-lg p-6 block hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="text-[var(--teal)]" />
                  <h2 className="font-serif text-2xl text-[var(--ink)] group-hover:text-[var(--teal)]">{p.title}</h2>
                </div>
                <p className="text-xs text-[var(--ink)]/50 mb-2">{p.date}</p>
                <p className="text-[var(--ink)]/75">{p.excerpt}</p>
                <span className="inline-block mt-3 text-sm text-[var(--teal)]">Lire la suite →</span>
              </Link>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
