// Generated from the anatomy skill (examples/vinspeq-figures/fx.mjs, fxTap): tap a flame or a spark and it flares.
export function fxTap(root: HTMLElement | SVGElement): () => void {
  const NS = "http://www.w3.org/2000/svg";
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function burst(g: SVGGElement & { __fxT?: number }) {
    const s = Number(g.dataset.s) || 6;
    const flame = g.dataset.fx === "flame";
    g.classList.add("fx-boost");
    clearTimeout(g.__fxT);
    g.__fxT = window.setTimeout(() => g.classList.remove("fx-boost"), 2600);
    if (still() || !Element.prototype.animate) return;
    if (!flame) {
      const glow = document.createElementNS(NS, "circle");
      glow.setAttribute("class", "fx-spark-glow");
      glow.setAttribute("r", (s * 2.6).toFixed(2));
      glow.setAttribute("pointer-events", "none");
      g.appendChild(glow);
      glow.animate([{ opacity: 1, transform: "scale(.4)" }, { opacity: 0, transform: "scale(1.4)" }], { duration: 520, easing: "ease-out" }).onfinish = () => glow.remove();
    }
    const n = flame ? 16 : 22;
    for (let i = 0; i < n; i++) {
      const el = document.createElementNS(NS, flame ? "circle" : "path");
      let a: number, d: number, dur: number;
      if (flame) {
        el.setAttribute("class", "fx-ember");
        el.setAttribute("r", (s * 0.035 + Math.random() * s * 0.04).toFixed(2));
        el.setAttribute("cy", (-s * 0.55).toFixed(2));
        a = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
        d = s * (1 + Math.random() * 1.8);
        dur = 900 + Math.random() * 1000;
      } else {
        const L = s * (0.35 + Math.random() * 0.55);
        a = Math.random() * Math.PI * 2;
        el.setAttribute("class", "fx-streak");
        el.setAttribute("d", "M0 0L" + (Math.cos(a) * L).toFixed(2) + " " + (Math.sin(a) * L).toFixed(2));
        d = s * (2.4 + Math.random() * 3.6);
        dur = 420 + Math.random() * 480;
      }
      el.setAttribute("pointer-events", "none");
      g.appendChild(el);
      const ex = Math.cos(a) * d;
      const ey = Math.sin(a) * d + (flame ? 0 : d * 0.55);
      el.animate([{ transform: "translate(0px,0px)", opacity: 1 }, { transform: "translate(" + ex.toFixed(2) + "px," + ey.toFixed(2) + "px)", opacity: 0 }], { duration: dur, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => el.remove();
    }
  }
  const onDown = (e: Event) => {
    const g = (e.target as Element | null)?.closest?.(".fx-tap") as (SVGGElement & { __fxT?: number }) | null;
    if (g && root.contains(g)) burst(g);
  };
  // A flame inside a link flares instead of following the link.
  const onClick = (e: Event) => {
    if ((e.target as Element | null)?.closest?.(".fx-hit")) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  root.addEventListener("pointerdown", onDown);
  root.addEventListener("click", onClick, true);
  return () => {
    root.removeEventListener("pointerdown", onDown);
    root.removeEventListener("click", onClick, true);
  };
}
