// form-validation.js – enkel validering för kontakt‑ och medlemsformulär
// Visar felmeddelanden under respektive input om fältet lämnas tomt eller har fel format

function validateForm(event) {
  const form = event.target;
  const inputs = form.querySelectorAll('input, textarea, select');
  let valid = true;

  // Rensa tidigare felmeddelanden
  form.querySelectorAll('.error').forEach((el) => el.remove());

  inputs.forEach((input) => {
    const name = input.name;
    const value = input.value.trim();

    // Grundläggande required‑kontroll
    if (input.required && !value) {
      showError(input, 'Detta fält är obligatoriskt.');
      valid = false;
      return;
    }

    // Specifika fältkontroller
    if (name === 'email' || name === 'e-postadress') {
      if (value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {
        showError(input, 'Ange en giltig e‑postadress.');
        valid = false;
      }
    }

    if (name === 'telefon' || name === 'telefonnummer') {
      if (value && !/^\\+?\\d{7,15}$/.test(value.replace(/\\s+/g, ''))) {
        showError(input, 'Ange ett giltigt telefonnummer.');
        valid = false;
      }
    }
  });

  if (!valid) {
    event.preventDefault(); // Förhindra att formuläret skickas
  }
}

// Hjälpfunktion för att skapa felmeddelande
function showError(input, message) {
  const error = document.createElement('div');
  error.className = 'error';
  error.textContent = message;
  input.insertAdjacentElement('afterend', error);
}

// Lägg till lyssnare på alla formulär på sidan
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', validateForm);
  });
});