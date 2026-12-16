const menu = document.querySelector(".site-menu");
const toggle = menu?.querySelector(".menu-toggle");
const nav = menu?.querySelector(".site-nav");

if (menu && toggle && nav) {
  const mobileQuery = window.matchMedia("(max-width: 900px)");

  function setMenuOpen(isOpen) {
    menu.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("click", (event) => {
    if (mobileQuery.matches && !menu.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  mobileQuery.addEventListener("change", () => setMenuOpen(false));
}
