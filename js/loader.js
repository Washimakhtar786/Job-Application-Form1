async function loadComponent(id, file) {
  try {
    const res = await fetch(`../components/${file}`);
    if (!res.ok) throw new Error("Failed to load " + file);

    const html = await res.text();
    document.getElementById(id).innerHTML = html;
  } catch (err) {
    console.error(err);
  }
}

function initDarkModeToggle() {
  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "darkToggle") {
      const pressed = e.target.getAttribute("aria-pressed") === "true";
      document.body.classList.toggle("dark", !pressed);
      e.target.setAttribute("aria-pressed", String(!pressed));
      localStorage.setItem("darkMode", String(!pressed));
    }
  });

  const dark = localStorage.getItem("darkMode") === "true";
  if (dark) {
    document.body.classList.add("dark");
    window.addEventListener("load", () => {
      const btn = document.getElementById("darkToggle");
      if (btn) btn.setAttribute("aria-pressed", "true");
    });
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("header", "header.html");
  await loadComponent("footer", "footer.html");

  initDarkModeToggle();
});
