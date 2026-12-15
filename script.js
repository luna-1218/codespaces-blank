const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("on");
      item.setAttribute("aria-selected", "false");
    });
    panels.forEach((panel) => panel.classList.remove("on"));

    tab.classList.add("on");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(tab.dataset.tab)?.classList.add("on");
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const topbar = document.querySelector(".topbar");

menuToggle.addEventListener("click", () => {
  const isOpen = topbar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    topbar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
