const dots = document.querySelectorAll(".dot");
const sections = document.querySelectorAll("section");

/* Menuen viser hvor man er med scroll */
window.addEventListener("scroll", () => {
  sections.forEach((section, index) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    /* Fjerner/tilføjer active klassen alt efter sektionen man er ved */
    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      dots.forEach((dot) => dot.classList.remove("active"));
      dots[index].classList.add("active");
    }
  });
});

/* Man bliver taget til en specifik sektion ved at klikke */
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    sections[index].scrollIntoView({ behavior: "smooth" });
  });
});
