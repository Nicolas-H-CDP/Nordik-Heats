// Filtrage des créations
const tabButtons = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.card');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// Formulaire Cercle des initiés (mode démo)
const form = document.getElementById('waitlist-form');
const emailInput = document.getElementById('waitlist-email');
const msg = document.getElementById('waitlist-msg');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;
    msg.textContent = `Bienvenue dans le cercle (${email}) — Mode démo actif en attendant l'ouverture.`;
    form.reset();
  });
}
