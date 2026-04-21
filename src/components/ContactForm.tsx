import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="watercolor-card rounded-lg p-6 md:p-8 max-w-xl mx-auto space-y-4"
    >
      <h3 className="font-serif text-2xl text-[var(--ink)]">Contact</h3>
      <p className="text-sm text-[var(--ink)]/70">Une question, une commande, une envie de collaboration ? Écrivez-moi !</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Nom</span>
          <input required className="mt-1 w-full rounded-md border border-[var(--ink)]/20 bg-white/60 px-3 py-2 focus:outline-none focus:border-[var(--teal)]" />
        </label>
        <label className="block">
          <span className="text-sm">Email</span>
          <input required type="email" className="mt-1 w-full rounded-md border border-[var(--ink)]/20 bg-white/60 px-3 py-2 focus:outline-none focus:border-[var(--teal)]" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm">Message</span>
        <textarea required rows={5} className="mt-1 w-full rounded-md border border-[var(--ink)]/20 bg-white/60 px-3 py-2 focus:outline-none focus:border-[var(--teal)]" />
      </label>
      <button type="submit" className="px-6 py-2 rounded-md bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--teal)] transition-colors">
        Envoyer
      </button>
      {sent && <p className="text-sm text-[var(--teal)]">Merci ! Votre message a été pris en compte.</p>}
    </form>
  );
}
