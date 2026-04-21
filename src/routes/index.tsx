import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { categories } from "@/data/gallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ValFantasy — Aquarelles & illustrations" },
      { name: "description", content: "Galerie d'aquarelles de Valérie : paysages du Pic Saint Loup, carnets de voyages, univers fantastique et illustrations sur mesure." },
      { property: "og:title", content: "ValFantasy — Aquarelles & illustrations" },
      { property: "og:description", content: "Galerie d'aquarelles de Valérie : Pic Saint Loup, voyages, fantastique, illustrations." },
      { property: "og:image", content: categories[0].cover },
      { name: "twitter:image", content: categories[0].cover },
    ],
  }),
  component: GaleriePage,
});

function GaleriePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        <header className="text-center mb-12">
          <h1 className="font-serif text-5xl md:text-6xl text-[var(--ink)]">Galerie</h1>
          <p className="mt-4 text-[var(--ink)]/70 italic">Cliquez sur une image pour explorer un univers</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
          {categories.map(c => (
            <Link
              key={c.slug}
              to="/galerie/$slug"
              params={{ slug: c.slug }}
              className="group block watercolor-card rounded-lg overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.cover} alt={c.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 text-center">
                <h2 className="font-serif text-2xl text-[var(--ink)] group-hover:text-[var(--teal)] transition-colors">{c.title}</h2>
                {c.subtitle && <p className="mt-1 text-sm text-[var(--ink)]/60">{c.subtitle}</p>}
              </div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
