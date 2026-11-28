// Per-work concordance filter on lemma pages (src/pages/lexicon/[lemma].astro).
const buttons = [...document.querySelectorAll<HTMLButtonElement>(".freq [data-filter]")];
const items = [...document.querySelectorAll<HTMLLIElement>(".conc li[data-w]")];
const bar = document.getElementById("conc-filter-bar");
const label = document.getElementById("conc-filter-label");
const resetBtn = document.getElementById("conc-filter-reset");

if (buttons.length && items.length && bar && label && resetBtn) {
  let active = "";

  const apply = (slug: string, title?: string) => {
    active = slug;
    let shown = 0;
    for (const li of items) {
      const match = !slug || li.dataset.w === slug;
      li.hidden = !match;
      if (match) shown++;
    }
    for (const btn of buttons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === slug));
    }
    bar.hidden = !slug;
    if (slug) {
      label.textContent = `Showing ${shown.toLocaleString("en")} occurrence${shown === 1 ? "" : "s"} in ${title ?? slug}.`;
    }
  };

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const slug = btn.dataset.filter!;
      apply(active === slug ? "" : slug, btn.dataset.title);
    });
  }
  resetBtn.addEventListener("click", () => apply(""));
}
