import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

type Post = { title: string; description: string; image?: string; render: () => ReactNode };

const POSTS: Record<string, Post> = {
  ateliers: {
    title: "Ateliers",
    description: "Prochains ateliers aquarelle ValFantasy autour du Pic Saint Loup.",
    render: () => (
      <>
        <p><strong>Je partage ici mes prochains ateliers aquarelle !</strong></p>
        <p>Viens explorer l’univers magique de l’aquarelle ! Nous jouerons avec la fusion des couleurs à travers différentes techniques et créerons des motifs selon tes envies : paysages, animaux, personnages…</p>

        <h3 className="font-serif text-2xl mt-8 mb-2">Cours aquarelle — Centre Fernand Arnaud (St Clément de Rivière)</h3>
        <p>Le jeudi de 9h à 11h, avec l'association Art et Plaisir. Cours d'essai offert.</p>

        <h3 className="font-serif text-2xl mt-8 mb-2">Ateliers aquarelle — Librairie Samtinalit (St Mathieu de Tréviers)</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Vendredi 6 février, 10h à 12h</li>
          <li>Vendredi 20 février, 10h à 12h</li>
          <li>Mercredi 25 février, 10h à 12h</li>
          <li>Mercredi 4 mars, 10h à 12h</li>
          <li>Vendredi 6 mars, 10h à 12h</li>
          <li>Mercredi 11 mars, 10h à 12h</li>
          <li>Vendredi 20 mars, 10h à 12h</li>
        </ul>
        <p className="mt-2">Ouvert aux adultes et enfants à partir de 7 ans. Tout niveau. Matériel fourni. Tarif : 15 € — 6 places par atelier.</p>
        <p><a className="text-[var(--teal)] underline" href="https://valfantasy.sumupstore.com/product/ateliers-aquarelle-librairie-samtinalit" target="_blank" rel="noreferrer">Inscription</a></p>

        <h3 className="font-serif text-2xl mt-8 mb-2">Ateliers aquarelle — Atelier Midi 32 (Viols le Fort)</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Mercredi 11 février, 10h30 à 12h30</li>
          <li>Vendredi 27 février, 10h30 à 12h30</li>
          <li>Jeudi 5 mars, 10h30 à 12h30</li>
          <li>Mercredi 18 mars, 10h30 à 12h30</li>
        </ul>
        <p className="mt-2">Ouvert aux adultes et enfants à partir de 7 ans. Tarif : 18 € — 8 places par atelier.</p>
        <p><a className="text-[var(--teal)] underline" href="https://valfantasy.sumupstore.com/" target="_blank" rel="noreferrer">Inscription</a></p>

        <h3 className="font-serif text-2xl mt-8 mb-2">Ateliers — Office de tourisme du Grand Pic St Loup</h3>
        <p>Dates à venir. Lieu : Office de tourisme du Grand Pic St Loup, Saint Clément de Rivière. Ouvert à tous à partir de 7 ans. Tarif : 7 € — 8 places.</p>
        <p><a className="text-[var(--teal)] underline" href="https://boutique.tourisme-picsaintloup.fr/billetterie/les-ateliers" target="_blank" rel="noreferrer">Inscriptions sur le site de l'Office de tourisme</a></p>

        <h3 className="font-serif text-2xl mt-8 mb-2">Vous souhaitez que j'anime un atelier chez vous ?</h3>
        <p>C'est possible ! Contactez-moi via la rubrique <Link to="/contact" className="text-[var(--teal)] underline">Contact</Link> pour discuter de vos envies et modalités.</p>
      </>
    ),
  },
  marches: {
    title: "Marchés",
    description: "Retrouvons-nous sur les prochains marchés autour du Pic Saint Loup.",
    render: () => (
      <>
        <p>Retrouvons-nous sur les prochains marchés pour échanger sur mes créations et découvrir mon univers.</p>
        <ul className="list-disc list-inside space-y-1 mt-4">
          <li>Dimanche 30 novembre — Marché de Noël du Triadou</li>
          <li>Samedi 6 et dimanche 7 décembre — Marché des santons à St Jean de Cuculles</li>
          <li>Vendredi 12 décembre — Marché de Noël de Teyran</li>
          <li>Dimanche 14 décembre — Marché de Noël de St Mathieu de Tréviers</li>
        </ul>
      </>
    ),
  },
  boutiques: {
    title: "Boutiques",
    description: "Liste des boutiques où retrouver les créations ValFantasy.",
    render: () => (
      <>
        <p><strong>Liste des boutiques où vous pourrez retrouver mes créations en vente :</strong></p>
        <ul className="list-disc list-inside space-y-2 mt-4">
          <li><a className="text-[var(--teal)] underline" href="https://www.montpellier-tourisme.fr/" target="_blank" rel="noreferrer">Office de Tourisme de Montpellier</a></li>
          <li><a className="text-[var(--teal)] underline" href="https://www.grandpicsaintloup-tourisme.fr/" target="_blank" rel="noreferrer">Office de Tourisme du Grand Pic Saint Loup</a> — Saint Clément de Rivière et Saint Martin de Londres</li>
          <li>Printyplanet — Claret</li>
          <li>Librairie Samtinalit — Saint Mathieu de Tréviers</li>
          <li><a className="text-[var(--teal)] underline" href="https://midi32.fr/" target="_blank" rel="noreferrer">Atelier Midi 32</a> — Viols le Fort</li>
          <li>Les Créateurs du Pic — Saint Martin de Londres</li>
          <li><a className="text-[var(--teal)] underline" href="https://www.atelierdemag.fr/" target="_blank" rel="noreferrer">L'Atelier de Mag</a> — Les Matelles</li>
          <li><a className="text-[var(--teal)] underline" href="https://vinaigrerie-montpellieraine.fr/" target="_blank" rel="noreferrer">Vinaigrerie Montpellieraine</a> — Les Matelles</li>
          <li>Boulangerie Chez Lulu — Sainte Croix de Quintillargues</li>
        </ul>
      </>
    ),
  },
  expositions: {
    title: "Expositions",
    description: "Expositions en cours et passées de ValFantasy.",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_1/1949086/279955_946364.jpeg",
    render: () => (
      <>
        <h3 className="font-serif text-2xl mb-3">Exposition jusqu'à fin août — Salon de coiffure Agnès Soronellas (Montpellier)</h3>
        <img src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_1/1949086/279955_946364.jpeg" alt="Exposition Agnès Soronellas" loading="lazy" className="rounded-md shadow-md my-6 w-full" />
        <h3 className="font-serif text-2xl mt-8 mb-2">Expositions passées</h3>
        <p><em>« Regards féériques en Pic Saint-Loup »</em> — du 2 octobre au 29 novembre, Office de Tourisme du Grand Pic Saint Loup, Saint Clément de Rivière.</p>
        <img src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_1/1949086/177053_705074.jpeg" alt="Regards féériques en Pic Saint-Loup" loading="lazy" className="rounded-md shadow-md my-6 w-full" />
      </>
    ),
  },
};

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = POSTS[params.slug];
    if (!post) throw notFound();
    return { post, slug: params.slug };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Article — ValFantasy" }] };
    const meta: Array<{ title?: string; name?: string; property?: string; content?: string }> = [
      { title: `${post.title} — ValFantasy` },
      { name: "description", content: post.description },
      { property: "og:title", content: `${post.title} — ValFantasy` },
      { property: "og:description", content: post.description },
    ];
    if (post.image) {
      meta.push({ property: "og:image", content: post.image });
      meta.push({ name: "twitter:image", content: post.image });
    }
    return { meta };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center justify-center p-10 text-center">
        <h1 className="font-serif text-3xl">Article introuvable</h1>
        <Link to="/actualites" className="mt-4 underline">Retour aux actualités</Link>
      </main>
      <SiteFooter />
    </div>
  ),
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full">
        <Link to="/actualites" className="inline-flex items-center gap-1 text-sm text-[var(--ink)]/70 hover:text-[var(--teal)] mb-6">
          <ChevronLeft size={16} /> Retour aux actualités
        </Link>
        <header className="text-center mb-10">
          <h1 className="font-serif text-5xl text-[var(--ink)]">{post.title}</h1>
        </header>
        <article className="watercolor-card rounded-lg p-8 md:p-10 font-serif text-lg text-[var(--ink)]/85 leading-relaxed space-y-4">
          {post.render()}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
