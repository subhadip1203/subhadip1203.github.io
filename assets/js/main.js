(function () {
  const root = document.documentElement;

  document.getElementById("year").textContent = new Date().getFullYear();

  // Light / dark toggle (follows the system setting until clicked)
  document.getElementById("theme").addEventListener("click", () => {
    const current = root.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Copy buttons next to the email, GitHub and LinkedIn links
  const icon = (path) =>
    `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${path}</svg>`;
  const copyIcon = icon('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>');
  const doneIcon = icon('<path d="M4 12l5 5L20 6"/>');

  const announce = document.createElement("div");
  announce.className = "sr-only";
  announce.setAttribute("role", "status");
  document.body.append(announce);

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // Fallback for browsers that block the Clipboard API
      const box = document.createElement("textarea");
      box.value = text;
      document.body.append(box);
      box.select();
      const ok = document.execCommand("copy");
      box.remove();
      return ok;
    }
  }

  const links = document.querySelectorAll(
    ':is(.actions, .contact) :is(a[href^="mailto:"], a[href="https://github.com/subhadip1203"], a[href*="linkedin.com/in/"])'
  );

  links.forEach((link) => {
    const value = link.getAttribute("href").replace("mailto:", "");
    const label = value.includes("@") ? "email address" : value.includes("github") ? "GitHub link" : "LinkedIn link";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.title = `Copy ${label}`;
    button.setAttribute("aria-label", button.title);
    button.innerHTML = copyIcon;

    const pair = document.createElement("span");
    pair.className = "pair";
    link.replaceWith(pair);
    pair.append(link, button);

    let timer;
    button.addEventListener("click", async () => {
      if (!(await copyText(value))) {
        announce.textContent = `Could not copy the ${label}`;
        return;
      }
      button.innerHTML = doneIcon;
      announce.textContent = `Copied the ${label}`;
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.innerHTML = copyIcon;
        announce.textContent = "";
      }, 1500);
    });
  });

  // Expand / collapse every role
  const spans = document.querySelectorAll(".span");
  const expand = document.getElementById("expand");

  expand.addEventListener("click", () => {
    const open = expand.getAttribute("aria-pressed") !== "true";
    spans.forEach((s) => (s.open = open));
    expand.setAttribute("aria-pressed", String(open));
    expand.textContent = open ? "Collapse all" : "Expand all";
  });
})();
