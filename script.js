// Filtrage de la matrice 3 / 3
const tabButtons = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.card');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Formulaire de liste d'attente (prototype client)
const form = document.getElementById('waitlist-form');
const emailInput = document.getElementById('waitlist-email');
const msg = document.getElementById('waitlist-msg');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;
    msg.textContent = `Merci ! (${email}) — Ce formulaire est en mode démo en attendant l'ouverture officielle.`;
    form.reset();
  });
}
