(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const year = document.getElementById("year");

  year.textContent = String(new Date().getFullYear());

  // Theme: load saved or system preference
  const saved = localStorage.getItem("theme");
  const systemPrefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = saved || (systemPrefersLight ? "light" : "dark");

  setTheme(initial);

  btn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    setTheme(current === "light" ? "dark" : "light");
  });

  function setTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      btn.querySelector(".theme-icon").textContent = "☀";
    } else {
      root.removeAttribute("data-theme");
      btn.querySelector(".theme-icon").textContent = "☾";
    }
    localStorage.setItem("theme", theme);
  }
})();
