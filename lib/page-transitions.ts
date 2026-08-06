import { gsap } from "gsap";

export const DEFAULT_PAGE_TRANSITION = "fade" as const;

export const PAGE_TRANSITIONS = [
  {
    id: "fade",
    name: "Fade",
    description: "Soft opacity crossfade — the default.",
  },
  {
    id: "rise",
    name: "Rise",
    description: "Content lifts in from below.",
  },
  {
    id: "slide",
    name: "Slide",
    description: "Horizontal slide from the right.",
  },
  {
    id: "scale",
    name: "Scale",
    description: "Subtle zoom-in with fade.",
  },
  {
    id: "wipe",
    name: "Wipe",
    description: "Clip wipe revealing the page.",
  },
] as const;

export type PageTransitionId = (typeof PAGE_TRANSITIONS)[number]["id"];

export const PAGE_TRANSITION_IDS = PAGE_TRANSITIONS.map((t) => t.id) as [
  PageTransitionId,
  ...PageTransitionId[],
];

export function isPageTransitionId(value: string): value is PageTransitionId {
  return PAGE_TRANSITION_IDS.includes(value as PageTransitionId);
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs the selected enter animation on a page shell element.
 * Returns a cleanup that kills the tween / clears props.
 */
export function runPageTransition(
  id: PageTransitionId,
  element: HTMLElement
): () => void {
  gsap.killTweensOf(element);

  if (prefersReducedMotion()) {
    gsap.set(element, {
      clearProps: "opacity,transform,filter,clipPath",
    });
    return () => undefined;
  }

  const common = {
    duration: 0.45,
    ease: "power2.out",
    clearProps: "opacity,transform,filter,clipPath",
  } as const;

  let tween: gsap.core.Tween;

  switch (id) {
    case "rise":
      tween = gsap.from(element, {
        ...common,
        opacity: 0,
        y: 28,
      });
      break;
    case "slide":
      tween = gsap.from(element, {
        ...common,
        duration: 0.5,
        opacity: 0,
        x: 48,
      });
      break;
    case "scale":
      tween = gsap.from(element, {
        ...common,
        opacity: 0,
        scale: 0.96,
        transformOrigin: "50% 0%",
      });
      break;
    case "wipe":
      tween = gsap.from(element, {
        ...common,
        duration: 0.55,
        ease: "power3.out",
        clipPath: "inset(0 100% 0 0)",
      });
      break;
    case "fade":
    default:
      tween = gsap.from(element, {
        ...common,
        opacity: 0,
      });
      break;
  }

  return () => {
    tween.kill();
    gsap.set(element, {
      clearProps: "opacity,transform,filter,clipPath",
    });
  };
}
