document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".menu-toggle");
  const sidebar = document.querySelector(".course-sidebar");

  if (!toggleBtn || !sidebar) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
});