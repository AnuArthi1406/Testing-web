const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav?.classList.toggle("is-open", !isOpen);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#email-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get("email");
  const subject = encodeURIComponent("Let’s talk about AI solutions");
  const body = encodeURIComponent(`Hi NexVisi team,\n\nPlease contact me at ${email} to discuss an AI project.`);
  window.location.href = `mailto:hello@ipsum.com?subject=${subject}&body=${body}`;
});
