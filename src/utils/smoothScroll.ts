import { useEffect } from "react";

/**
 * Glides to in-page anchors (`#projects`, `#about`...) instead of jumping.
 *
 * CSS `scroll-behavior: smooth` isn't enough: browsers skip it when the system
 * has animations turned off, which is common on Windows. This is deliberately
 * NOT gated on prefers-reduced-motion: it only ever answers a click, it is
 * short, and any scroll, tap or key press stops it.
 */
const MIN_DURATION = 700;
const MAX_DURATION = 1300;
/* A slow frame (images decoding on the way) counts as this much at most, so the
   page pauses for an instant instead of skipping ahead. */
const MAX_FRAME = 32;

const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);

/** Space left above a section's title once the page has landed on it. */
const BREATHING_ROOM = 36;

/** Position in the page, ignoring transforms: sections slide in as they appear. */
function pageTop(element: HTMLElement): number {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
  }
  return top;
}

/**
 * Where the page must be for the section's content to start near the top of the
 * screen. The section's own top padding is skipped: landing on its edge leaves
 * the end of the previous section in view. (The header scrolls away with the
 * page, so there is nothing to clear.) A section whose content sits deeper than
 * its padding marks the first line with `data-scroll-anchor`.
 */
export function destination(element: HTMLElement): number {
  if (element.id === "top") return 0;

  const anchor = element.querySelector<HTMLElement>("[data-scroll-anchor]");
  const content = anchor
    ? pageTop(anchor)
    : pageTop(element) + (parseFloat(getComputedStyle(element).paddingTop) || 0);
  const top = content - BREATHING_ROOM;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(top, max));
}

let stopCurrent: (() => void) | null = null;

function glideTo(element: HTMLElement) {
  stopCurrent?.();

  const from = window.scrollY;
  const distance = Math.abs(destination(element) - from);
  const duration = Math.min(MAX_DURATION, Math.max(MIN_DURATION, distance * 0.45));
  const interruptions = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  let elapsed = 0;
  let previous: number | null = null;
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    interruptions.forEach((name) => window.removeEventListener(name, stop));
    stopCurrent = null;
  };

  const step = (now: number) => {
    elapsed += Math.min(MAX_FRAME, now - (previous ?? now));
    previous = now;
    const progress = Math.min(1, elapsed / duration);
    // Measured every frame: images that load on the way push the target down.
    const top = from + (destination(element) - from) * ease(progress);
    window.scrollTo({ top, behavior: "instant" });

    if (progress < 1) {
      frame = requestAnimationFrame(step);
      return;
    }
    stop();
    // Keyboard users carry on from the section, as with a normal anchor.
    element.setAttribute("tabindex", "-1");
    element.focus({ preventScroll: true });
  };

  interruptions.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  stopCurrent = stop;
  frame = requestAnimationFrame(step);
}

export function useSmoothAnchors() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const hash = link?.getAttribute("href") ?? "";
      // `#/...` is a route, and an anchor missing from this view belongs to the
      // home page: the router handles both.
      if (hash.length < 2 || hash.startsWith("#/")) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      glideTo(target);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      stopCurrent?.();
    };
  }, []);
}
