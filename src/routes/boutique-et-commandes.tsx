import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactForm } from "@/components/ContactForm";
import { ExternalLink, ShoppingBag, FileText, Sparkles } from "lucide-react";

export const Route = createFileRoute("/boutique-et-commandes")({
  head: () => ({
    meta: [
      { title: "Boutique et commandes — ValFantasy" },
      { name: "description", content: "Découvrez la boutique en ligne, le catalogue et les commandes personnalisées d'aquarelles ValFantasy." },
      { property: "og:title", content: "Boutique et commandes — ValFantasy" },
      { property: "og:description", content: "Boutique en ligne, catalogue et commandes personnalisées." },
    ],
  }),
  component: BoutiquePage,
});

function BoutiquePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        <header className="text-center mb-12">
          <h1 className="font-serif text-5xl text-[var(--ink)]">Boutique et commandes</h1>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="watercolor-card rounded-lg p-6 text-center">
            <FileText className="mx-auto mb-3 text-[var(--teal)]" />
            <h2 className="font-serif text-2xl mb-2">Catalogue</h2>
            <p className="text-sm text-[var(--ink)]/70 mb-4">Découvrez l'ensemble de mon offre.</p>
            <a href="https://uploads.strikinglycdn.com/files/58975300-ed95-4101-a6c5-e96b87bdeaaf/Catalogue%20sans%20prix%20ValFantasy_compressed.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[var(--teal)] hover:underline">
              Voir le catalogue <ExternalLink size={14} />
            </a>
          </div>
          <div className="watercolor-card rounded-lg p-6 text-center">
            <ShoppingBag className="mx-auto mb-3 text-[var(--rose)]" />
            <h2 className="font-serif text-2xl mb-2">Boutique en ligne</h2>
            <p className="text-sm text-[var(--ink)]/70 mb-4">Retrouvez mes créations dans ma boutique SumUp.</p>
            <a href="https://valfantasy.sumupstore.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[var(--rose)] hover:underline">
              Visiter la boutique <ExternalLink size={14} />
            </a>
          </div>
          <div className="watercolor-card rounded-lg p-6 text-center">
            <Sparkles className="mx-auto mb-3 text-[var(--gold)]" />
            <h2 className="font-serif text-2xl mb-2">Commandes</h2>
            <p className="text-sm text-[var(--ink)]/70">Œuvres personnalisées et impressions sur papier de qualité, divers formats.</p>
          </div>
        </div>

        <article className="watercolor-card rounded-lg p-8 md:p-10 mb-10 space-y-4 font-serif text-lg text-[var(--ink)]/85 leading-relaxed">
          <p>Une création vous plaît mais n'est pas disponible en boutique ? Contactez-moi !</p>
          <p>Vous habitez près de Montpellier ou êtes de passage dans la région ? Venez retirer votre commande directement à mon atelier, dans le charmant village des Matelles. Vous ne payez pas de frais de port, et je vous réserve un petit cadeau en plus.</p>
          <p>Pour cela, contactez-moi via le formulaire ci-dessous en m'indiquant le ou les produits souhaités.</p>
          <p>Je me régale de réaliser les commandes qui me sont confiées, en fusionnant vos souhaits avec mon propre univers. Pour une œuvre personnalisée ou une impression d'une création, n'hésitez pas à me contacter.</p>
        </article>

        <ContactForm />
      </main>
      <SiteFooter />
    </div>
  );
}
