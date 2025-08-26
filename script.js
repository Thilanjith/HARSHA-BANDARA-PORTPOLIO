// Smooth scroll helper
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// Contact form (non-functional demo)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    form.reset();
  });
});

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");
toggle?.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  menu?.classList.toggle("open");
});

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Hero entrance animation
window.addEventListener("load", () => {
  document.querySelector(".hero-content")?.classList.add("show");
});

// Reveal on scroll
const sections = document.querySelectorAll("main section");
const projectCards = document.querySelectorAll(".project-card");

const revealOnScroll = () => {
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });

  const projectsRect = document.querySelector("#projects")?.getBoundingClientRect();
  if (projectsRect && projectsRect.top < window.innerHeight - 100) {
    projectCards.forEach((card, index) => {
      setTimeout(() => card.classList.add("visible"), index * 200);
    });
  }
};


  // Animate project cards with staggered delay
  const projectsRect = document.querySelector("#projects").getBoundingClientRect();
  if (projectsRect.top < window.innerHeight - 100) {
    projectCards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("visible");
      }, index * 200);
    });
  };

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
