import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Lightbox } from "@/components/Lightbox";
import { categories } from "@/data/gallery";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/galerie/$slug")({
  loader: ({ params }): { cat: typeof categories[number] } => {
    const cat = categories.find(c => c.slug === params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ loaderData }) => {
    const cat = loaderData?.cat;
    if (!cat) return { meta: [{ title: "Galerie — ValFantasy" }] };
    return {
      meta: [
        { title: `${cat.title} — ValFantasy` },
        { name: "description", content: cat.subtitle || `Aquarelles : ${cat.title}` },
        { property: "og:title", content: `${cat.title} — ValFantasy` },
        { property: "og:description", content: cat.subtitle || `Aquarelles : ${cat.title}` },
        { property: "og:image", content: cat.cover },
        { name: "twitter:image", content: cat.cover },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center justify-center p-10 text-center">
        <h1 className="font-serif text-3xl">Catégorie introuvable</h1>
        <Link to="/" className="mt-4 underline">Retour à la galerie</Link>
      </main>
      <SiteFooter />
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-[var(--ink)]/70 hover:text-[var(--teal)] mb-6">
          <ChevronLeft size={16} /> Retour à la galerie
        </Link>
        <header className="text-center mb-10">
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--ink)]">{cat.title}</h1>
          {cat.subtitle && <p className="mt-3 text-[var(--ink)]/70 italic">{cat.subtitle}</p>}
        </header>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {cat.items.map((it: typeof cat.items[number], i: number) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className="group block watercolor-card rounded-md overflow-hidden text-left"
            >
              <div className="aspect-square overflow-hidden bg-[var(--paper-deep)]">
                <img src={it.thumb} alt={it.title || cat.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              {it.title && (
                <div className="px-2 py-2 text-center">
                  <p className="font-serif text-sm text-[var(--ink)] truncate">{it.title}</p>
                </div>
              )}
            </button>
          ))}
        </div>
      </main>
      <SiteFooter />
      {open !== null && (
        <Lightbox items={cat.items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </div>
  );
}
