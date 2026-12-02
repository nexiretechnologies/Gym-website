"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav__links");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

function closeNavigation() {
  if (!menuToggle || !navigation) return;

  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    navigation.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) closeNavigation();
  });
}

const revealElements = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const interest = String(formData.get("interest") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Gym enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nInterested in: ${interest}\nMessage: ${message || "Not provided"}`
    );

    formStatus.textContent = "Your email app will open with your enquiry. Send the email to complete your message.";
    window.location.href = `mailto:lionwolf30@gmail.com?subject=${subject}&body=${body}`;
  });
}

const siteHeader = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress");
const heroImage = document.querySelector(".hero__image");
const heroContent = document.querySelector(".hero__content");
const hero = document.querySelector(".hero");

if (heroImage) {
  const settle = () => heroImage.classList.add("is-settled");
  heroImage.addEventListener("animationend", settle, { once: true });
  window.setTimeout(settle, 1700);
}

function updateScrollEffects() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollY > 40);
  if (progressBar) progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;

  if (reducedMotion || !heroImage || !hero || !heroContent) return;

  const heroHeight = hero.offsetHeight;
  if (scrollY < heroHeight) {
    if (heroImage.classList.contains("is-settled")) {
      heroImage.style.transform = `translate3d(0, ${scrollY * 0.35}px, 0) scale(1.12)`;
    }
    heroContent.style.opacity = String(Math.max(0, 1 - scrollY / (heroHeight * 0.7)));
    heroContent.style.transform = `translateY(${scrollY * 0.18}px)`;
  }
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();
