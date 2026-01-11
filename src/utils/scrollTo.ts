export function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  // Keep URL clean (no #)
  window.history.replaceState(null, "", "/");

  el.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}
