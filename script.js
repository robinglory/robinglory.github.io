(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("rg-hub-theme", theme);

    if (theme === "light") {
      iconSun.classList.add("hidden");
      iconMoon.classList.remove("hidden");
      themeLabel.textContent = "Dark";
    } else {
      iconMoon.classList.add("hidden");
      iconSun.classList.remove("hidden");
      themeLabel.textContent = "Light";
    }
  }

  const savedTheme = localStorage.getItem("rg-hub-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else {
    applyTheme("dark");
  }

  toggleBtn.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
})();