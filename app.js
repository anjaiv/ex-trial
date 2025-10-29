document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("clickMeBtn");
  const out = document.getElementById("output");
  const subtitle = document.getElementById("subtitle");

  subtitle.textContent = "CSS е линкван во <head>, JS е на дното на <body>.";

  btn.addEventListener("click", () => {
    const now = new Date().toLocaleTimeString();
    out.textContent = `Кликнато во ${now}!`;
    out.classList.toggle("highlight");
    console.log("Копчето е кликнато → провери ја конзолата (F12).");
  });
});
