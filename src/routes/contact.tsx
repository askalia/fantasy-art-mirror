import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactForm } from "@/components/ContactForm";
import { MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ValFantasy" },
      { name: "description", content: "Contactez Valérie pour une commande, une collaboration ou un atelier aquarelle." },
      { property: "og:title", content: "Contact — ValFantasy" },
      { property: "og:description", content: "Contactez Valérie pour une commande ou une collaboration." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full">
        <header className="text-center mb-10">
          <h1 className="font-serif text-5xl text-[var(--ink)]">Contact</h1>
          <p className="mt-4 text-[var(--ink)]/70 italic">Une envie, une question, un projet ? Écrivez-moi.</p>
        </header>
        <div className="flex flex-wrap justify-center gap-6 mb-10 text-[var(--ink)]/80">
          <span className="inline-flex items-center gap-2"><MapPin size={18} /> Les Matelles, Hérault (34)</span>
          <a href="https://www.facebook.com/ValFantasyArt" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--teal)]"><FacebookIcon as Facebook size={18} /> Facebook</a>
          <a href="https://www.instagram.com/valfantasy.art/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--rose)]"><InstagramIcon as Instagram size={18} /> Instagram</a>
        </div>
        <ContactForm />
      </main>
      <SiteFooter />
    </div>
  );
}
