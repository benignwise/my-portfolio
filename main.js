// ── Scroll Reveal ──────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 90);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ── Skill Bar Animation ─────────────────────────
const skillsGrid = document.querySelector('.skills-grid');

if (skillsGrid) {
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.skill-card');
          cards.forEach((card, i) => {
            const level = card.dataset.level || '70';
            const fill = card.querySelector('.skill-fill');
            setTimeout(() => {
              fill.style.width = level + '%';
            }, i * 120);
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  skillObserver.observe(skillsGrid);
}

// ── Contact Form ────────────────────────────────
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.btn-send');
    const original = btn.textContent;
    btn.textContent = 'Sent! ✓';
    btn.style.background = '#6dbe8d';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.color = '';
      this.reset();
    }, 3000);
  });
}
