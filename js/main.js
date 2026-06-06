const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navbar.classList.toggle("open");
});
document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navbar.classList.remove("open");
  });
});

const skillSection = document.querySelector(".hard-skill");
if (skillSection) observer.observe(skillSection);
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
const cards = document.querySelectorAll(".card-experience,.skill-card,.card");
const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
        }, i * 80);
        cardObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(24px)";
  card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  cardObserver.observe(card);
});
