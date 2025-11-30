// ==========================
// LOAD TEMA SAAT HALAMAN DIBUKA
// ==========================
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

// ==========================
// TOMBOL TOGGLE THEME
// ==========================
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.textContent = savedTheme === "light" ? "🌙" : "☀️";

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    themeToggle.textContent = newTheme === "light" ? "🌙" : "☀️";
  });
}
