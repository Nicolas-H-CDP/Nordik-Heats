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

// Apparition douce au scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => obs.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Formulaire Le Clan (Web3Forms prêt à l'emploi + fallback démo)
const form = document.getElementById('waitlist-form');
const emailInput = document.getElementById('waitlist-email');
const msg = document.getElementById('waitlist-msg');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;

    const accessKey = form.querySelector('input[name="access_key"]')?.value || '';
    if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
      msg.textContent = `Bienvenue dans le Clan (${email}) — Mode démo actif (ajoute ta clé Web3Forms dans index.html).`;
      form.reset();
      return;
    }

    msg.textContent = 'Envoi en cours…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        msg.textContent = `Bienvenue dans le Clan ! Vous serez averti en priorité à l'ouverture.`;
        form.reset();
      } else {
        msg.textContent = "Une erreur s'est produite. Réessayez dans un instant.";
      }
    } catch {
      msg.textContent = "Impossible d'envoyer pour le moment. Vérifiez votre connexion.";
    }
  });
}
