import { useEffect } from "react";

/** זרקור שעוקב אחרי העכבר והטיה תלת־ממדית לאלמנטים עם המחלקה tilt. */
export function usePointerEffects(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--mx", `${event.clientX}px`);
      root.style.setProperty("--my", `${event.clientY}px`);
      const card = (event.target as Element).closest?.<HTMLElement>(".tilt");
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--rx", `${-y * 12}deg`);
      card.style.setProperty("--ry", `${x * 12}deg`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);
}
