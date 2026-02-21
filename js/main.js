// main.js – hanterar navigation (hamburger‑meny) och laddar nav.html i varje sida

// Ladda navigationen och injicera i <header>
// Detta körs när DOM är klar
document.addEventListener('DOMContentLoaded', () => {
  // Hämta nav.html och placera innehållet i dokumentets <body> (i början)
  fetch('./nav.html')
    .then((resp) => resp.text())
    .then((html) => {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = html;
      // Sätt in navigationen först i body
      document.body.insertAdjacentElement('afterbegin', wrapper.firstElementChild);
      // Efter att nav har laddats, initiera hamburger‑beteende
      initHamburger();
    })
    .catch((err) => console.error('Kunde inte ladda navigation:', err));
});

// Hamburger‑meny: visa/dölj <ul>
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