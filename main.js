// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 },
);
reveals.forEach((el) => observer.observe(el));

// Nav shadow
window.addEventListener("scroll", () => {
  document.getElementById("mainNav").style.boxShadow =
    window.scrollY > 20 ? "0 2px 24px rgba(0,0,0,0.07)" : "none";
});

// Burger menu
document.getElementById("burger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach((a) =>
  a.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  }),
);

// Collection filter tabs
const tabs = document.querySelectorAll(".tab-btn");
const items = document.querySelectorAll(".col-item");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const filter = tab.dataset.filter;
    items.forEach((item) => {
      if (filter === "all" || item.dataset.cat === filter) {
        item.classList.remove("hidden");
        // re-trigger reveal animation
        item.classList.remove("visible");
        setTimeout(() => item.classList.add("visible"), 50);
      } else {
        item.classList.add("hidden");
      }
    });
  });
});
