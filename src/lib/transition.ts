let latest: ViewTransition | undefined;

/** Runs a DOM update inside a view transition, or plainly where that is unsupported or unwanted. */
export function withTransition(kind: "theme" | "filter", update: () => void) {
  if (
    !("startViewTransition" in document) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return update();
  const root = document.documentElement;
  root.dataset.motion = kind;
  const transition = document.startViewTransition(update);
  latest = transition;
  // A second click skips the first transition; only the last one cleans up.
  transition.finished.finally(() => {
    if (latest === transition) delete root.dataset.motion;
  });
}
