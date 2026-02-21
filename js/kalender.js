// kalender.js – renderar en enkel statisk månadskalender (svenska veckodagar)
/**
 * Skapar en kalender för den aktuella månaden och placerar den i elementet med id="calendar".
 * Inga externa data, bara placeholder‑event.
 */
function renderKalender() {
  const calendarEl = document.getElementById('calendar');
  if (!calendarEl) return;

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0‑baserad

  // Veckodagar på svenska
  const weekDays = ['Må', 'Ti', 'On', 'To', 'Fr', 'Lö', 'Sö'];

  // Skapa rubriker
  weekDays.forEach((d) => {
    const header = document.createElement('div');
    header.className = 'day-header';
    header.textContent = d;
    calendarEl.appendChild(header);
  });

  // Antal dagar i månaden
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Vilken veckodag den första dagen är (0 = söndag i JS, men vi vill börja på måndag)
  const firstDay = new Date(year, month, 1).getDay(); // 0=sö,1=må...
  // Anpassa till måndag som första kolumn
  const offset = (firstDay === 0) ? 6 : firstDay - 1;

  // Fyll tomma celler före första dagen
  for (let i = 0; i < offset; i++) {
    const empty = document.createElement('div');
    empty.className = 'day-cell empty';
    calendarEl.appendChild(empty);
  }

  // Fyll dagceller
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement('div');
    cell.className = 'day-cell';
    cell.textContent = d;

    // Placeholder‑event: om datum är 5:e eller 20:e lägg till en kort text
    if (d === 5) {
      const ev = document.createElement('div');
      ev.className = 'event';
      ev.style.fontSize = '0.75rem';
      ev.style.color = 'var(--accent)';
      ev.textContent = 'Skjutlek';
      cell.appendChild(ev);
    }
    if (d === 20) {
      const ev = document.createElement('div');
      ev.className = 'event';
      ev.style.fontSize = '0.75rem';
      ev.style.color = 'var(--accent)';
      ev.textContent = 'Tävling';
      cell.appendChild(ev);
    }

    calendarEl.appendChild(cell);
  }
}

// Initiera när DOM är klar
document.addEventListener('DOMContentLoaded', renderKalender);