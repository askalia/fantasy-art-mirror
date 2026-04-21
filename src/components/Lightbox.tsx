import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Item = { title: string; full: string };

export function Lightbox({ items, index, onClose, onChange }: {
  items: Item[]; index: number; onClose: () => void; onChange: (i: number) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onChange]);

  const item = items[index];
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={onClose}>
      <button onClick={onClose} aria-label="Fermer" className="absolute top-4 right-4 text-white/80 hover:text-white p-2"><X /></button>
      <button onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }} aria-label="Précédent" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2"><ChevronLeft size={32} /></button>
      <button onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }} aria-label="Suivant" className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2"><ChevronRight size={32} /></button>
      <figure className="max-w-6xl max-h-[88vh] flex flex-col items-center gap-3" onClick={e => e.stopPropagation()}>
        <img src={item.full} alt={item.title} className="max-h-[80vh] max-w-full object-contain shadow-2xl" />
        {item.title && <figcaption className="font-serif text-white/90 text-lg">{item.title}</figcaption>}
      </figure>
    </div>
  );
}
