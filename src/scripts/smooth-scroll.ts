/** Défilement fluide (Lenis), désactivé si l'utilisateur demande moins d'animations. */
import Lenis from "lenis";

let lenis: Lenis | null = null;

export function initSmoothScroll(): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches || lenis) return;

  lenis = new Lenis({ anchors: true, lerp: 0.12 });

  const raf = (time: number): void => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // Si la préférence change en cours de visite, on rend la main au navigateur.
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      lenis?.destroy();
      lenis = null;
    }
  });
}
