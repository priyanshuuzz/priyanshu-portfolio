import { useEffect, useState } from "react";

export const stops = ["home", "projects", "about", "expertise", "questions", "contact"];
export const treasures = ["firefly", "coffee", "floppy"];
const key = "desk-collection-v1";
const found = new Set<string>();
function restore() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(saved))
      for (const id of saved) if ([...stops, ...treasures].includes(id)) found.add(id);
  } catch {
    /* Private browsing can restrict storage. */
  }
}
export function collect(id: string) {
  restore();
  if (found.has(id)) return;
  found.add(id);
  try {
    localStorage.setItem(key, JSON.stringify([...found]));
  } catch {
    /* Keep this visit in memory. */
  }
  window.dispatchEvent(new Event(key));
}
export function useCollection() {
  const [items, setItems] = useState<string[]>([]);
  useEffect(() => {
    function update() {
      restore();
      setItems([...found]);
    }
    update();
    window.addEventListener(key, update);
    return () => window.removeEventListener(key, update);
  }, []);
  return items;
}
export function useExplore() {
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            collect(entry.target.id);
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -8%" },
    );
    for (const id of stops) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
}
