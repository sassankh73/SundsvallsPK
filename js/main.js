 // main.js – hanterar navigation (hamburger‑meny)

document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
});

function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('nav-list');

  if (!hamburger || !navList) return;

  hamburger.addEventListener('click', () => {
    navList.classList.toggle('show');
  });
}

// Exportera (för eventuell testning)
export { initHamburger };
