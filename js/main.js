 // main.js – hanterar navigation (hamburger‑meny)

document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  initDropdown();
});

function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('nav-list');

  if (!hamburger || !navList) return;

  hamburger.addEventListener('click', () => {
    navList.classList.toggle('show');
  });
}

/* Dropdown handling */
function initDropdown() {
  const klubbenItem = document.querySelector('.has-dropdown');
  if (!klubbenItem) return;

  // Click/tap for mobile – toggle submenu
  klubbenItem.addEventListener('click', e => {
    if (e.target.tagName.toLowerCase() === 'a') {
      const expanded = klubbenItem.getAttribute('aria-expanded') === 'true';
      klubbenItem.setAttribute('aria-expanded', !expanded);
      klubbenItem.classList.toggle('show', !expanded);
      e.preventDefault(); // prevent navigation when toggling
    }
  });

  // Close submenu when clicking outside
  document.addEventListener('click', e => {
    if (!klubbenItem.contains(e.target)) {
      klubbenItem.setAttribute('aria-expanded', 'false');
      klubbenItem.classList.remove('show');
    }
  });

  // Keyboard accessibility (Enter / Space)
  klubbenItem.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const expanded = klubbenItem.getAttribute('aria-expanded') === 'true';
      klubbenItem.setAttribute('aria-expanded', !expanded);
      klubbenItem.classList.toggle('show', !expanded);
    }
  });
}

// Exportera (för eventuell testning)
export { initHamburger, initDropdown };
