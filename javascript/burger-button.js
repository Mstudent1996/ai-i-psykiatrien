// burger-button.js
document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.querySelector(".burger-btn");
  const navList = document.querySelector(".nav-list");

  if (!burgerBtn || !navList) {
    console.warn("Burger-knap eller .nav-list blev ikke fundet.");
    return;
  }

  burgerBtn.setAttribute("aria-expanded", "false");
  burgerBtn.setAttribute("aria-label", "Åbn menu");

  burgerBtn.addEventListener("click", () => {
    const open = burgerBtn.classList.toggle("is-active"); // <- gør til kryds
    // Brug én (eller begge) afhængigt af din CSS:
    navList.classList.toggle("is-open", open);
    navList.classList.toggle("show", open); // kompatibilitet hvis du allerede har "show"

    burgerBtn.setAttribute("aria-expanded", String(open));
    burgerBtn.setAttribute("aria-label", open ? "Luk menu" : "Åbn menu");
  });
});
