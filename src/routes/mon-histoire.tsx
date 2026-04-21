import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/mon-histoire")({
  head: () => ({
    meta: [
      { title: "Mon histoire — ValFantasy" },
      { name: "description", content: "Valérie, artiste aquarelliste installée au pied du Pic Saint Loup. Découvrez son parcours et son univers." },
      { property: "og:title", content: "Mon histoire — ValFantasy" },
      { property: "og:description", content: "Le parcours de Valérie, artiste aquarelliste au pied du Pic Saint Loup." },
    ],
  }),
  component: HistoirePage,
});

const PARAGRAPHS = [
  "Native de Montpellier, je vis dans un charmant village au pied du Pic St Loup, dans l’Hérault.",
  "Attirée par le dessin et la peinture depuis l’enfance, j'ai été inspirée et guidée dans mon éveil artistique par ma mère, très créative, et mon grand-père, photographe et peintre amateur.",
  "J’ai expérimenté plusieurs techniques (pastels, acrylique, crayons) et me suis amusée avec des loisirs créatifs tels que le scrapbooking.",
  "En 2020, je participe à un stage d’aquarelle en ligne. Je redécouvre alors cette technique que j’avais jusqu’alors peu travaillée car elle me paraissait difficile.",
  "Je m'amuse avec la fusion des couleurs, le dosage de l’eau, et j'y ajoute ma touche personnelle. Je me sens en phase avec moi-même quand je peins.",
  "J’ai commencé à peindre les paysages de la région, des carnets de voyages, des créations originales pour offrir… C’est merveilleux de peindre ce qui me tient à cœur et de le partager.",
  "Mon style se nourrit de plusieurs univers : fantastique, féérique, charmes de la nature, villages et patrimoine.",
  "Après avoir participé à quelques marchés, j'ai décidé de me professionnaliser et de m’établir en tant qu’artiste-auteur. Dès lors, je vends mes premières œuvres, collabore avec des artisans et entreprises locales, crée des illustrations pour les journaux d’une association et réalise des œuvres sur commande.",
  "Début 2023, je me lance à temps plein dans mon activité artistique, car c’est ce qui m’anime et me fait vibrer.",
  "De nouveaux projets se concrétisent : cartes postales, tableaux, marque-pages et autres formats à partir de mes aquarelles. Ces créations sont vendues en boutiques, aux professionnels (avec personnalisation) comme aux particuliers.",
  "Je collabore avec un imprimeur local pour donner vie à ces beaux projets.",
  "Pour suivre mon actualité, rendez-vous sur mes profils Instagram et Facebook (liens en haut de page).",
];

function HistoirePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        <header className="text-center mb-10">
          <p className="font-script text-4xl text-[var(--teal)]">Je m'appelle</p>
          <h1 className="font-serif text-5xl md:text-6xl text-[var(--ink)] mt-1">Valérie</h1>
          <p className="mt-4 text-[var(--ink)]/60 italic">Les Matelles, au pied du Pic Saint Loup</p>
        </header>
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-8 items-start">
          <div className="md:sticky md:top-24">
            <img
              src="https://web.archive.org/web/20260208102302/https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/1949086/790185_731182.jpg"
              alt="Valérie, artiste aquarelliste au pied du Pic Saint Loup"
              loading="lazy"
              className="w-full h-auto rounded-lg shadow-[0_10px_40px_-20px_oklch(0.4_0.05_250/0.35)] border border-[oklch(0.85_0.02_250/0.4)]"
            />
          </div>
          <article className="watercolor-card rounded-lg p-8 md:p-10 space-y-5 text-[var(--ink)]/85 leading-relaxed font-serif text-lg">
            {PARAGRAPHS.map((p, i) => <p key={i}>{p}</p>)}
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
