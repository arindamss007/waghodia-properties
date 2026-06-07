const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const modal = document.querySelector(".enquiry-modal");
const modalPanel = document.querySelector(".modal-panel");
const enquiryForm = document.querySelector("#enquiry-form");
const firstInput = enquiryForm.querySelector("input");

document.querySelector("#year").textContent = new Date().getFullYear();

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("active");
  mobileMenu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("active");
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

function openEnquiry() {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  window.setTimeout(() => firstInput.focus(), 450);
}

function closeEnquiry() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  window.setTimeout(() => {
    modalPanel.classList.remove("submitted");
    enquiryForm.reset();
  }, 500);
}

document.querySelectorAll("[data-open-enquiry]").forEach((button) => {
  button.addEventListener("click", openEnquiry);
});

document.querySelectorAll("[data-close-enquiry]").forEach((button) => {
  button.addEventListener("click", closeEnquiry);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeEnquiry();
  }
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  modalPanel.classList.add("submitted");
  modalPanel.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.animationDelay = `${Math.min(index % 4, 3) * 80}ms`;
  observer.observe(element);
});

if (window.location.hash) {
  const linkedSection = document.querySelector(window.location.hash);
  linkedSection?.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("visible");
  });
}

window.addEventListener(
  "scroll",
  () => {
    const hero = document.querySelector(".hero-image");
    if (window.scrollY < window.innerHeight) {
      hero.style.transform = `scale(1.035) translateY(${window.scrollY * 0.08}px)`;
    }
  },
  { passive: true }
);
