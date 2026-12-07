const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu({ returnFocus = false } = {}) {
  nav?.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
  if (returnFocus) menu?.focus();
}
menu?.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  nav?.classList.toggle('open', !expanded);
});
nav?.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('click', event => {
  if (!event.target.closest('header')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    closeMenu({ returnFocus: true });
  }
});
const mobileNavigation = window.matchMedia('(max-width: 900px)');
mobileNavigation.addEventListener('change', () => closeMenu());
const lightbox = document.querySelector('#lightbox');
document.querySelectorAll('[data-lightbox]').forEach(button => {
  button.addEventListener('click', () => {
    const original = button.querySelector('img');
    const enlarged = lightbox.querySelector('img');
    enlarged.src = original.src;
    enlarged.alt = original.alt;
    lightbox.querySelector('p').textContent = original.alt;
    lightbox.showModal();
  });
});
lightbox?.querySelector('.close').addEventListener('click', () => lightbox.close());
lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) {
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  }
});
document.querySelector('#contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const body = `Navn og adresse: ${data.get('name')}\nE-post: ${data.get('email')}\nØnsket tidspunkt: ${data.get('when') || 'Ikke oppgitt'}\n\nProsjekt:\n${data.get('message')}`;
  window.location.href = `mailto:firmapost@tomlangen.no?subject=${encodeURIComponent('Forespørsel om befaring')}&body=${encodeURIComponent(body)}`;
  document.querySelector('#form-status').textContent = 'Forespørselen er klargjort i e-postprogrammet ditt. Trykk Send der for å sende den. Hvis programmet ikke åpnes, ring 48 45 58 59 eller skriv til firmapost@tomlangen.no.';
});

// Subtle entrance effects, respecting the visitor's motion preference.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver;
function configureMotion() {
  revealObserver?.disconnect();
  document.querySelectorAll('.motion-reveal').forEach(element => {
    element.classList.remove('motion-reveal', 'is-visible');
  });
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.heading-row, .svc, .quote, .collage > a, .tom-text, .tom-photo, .proj-lead, .gallery .shot, .reel, .spec-row, .wide-slab, .pour-row, .slab-intro').forEach(element => {
    // Content already on screen remains visible immediately.
    if (element.getBoundingClientRect().top < window.innerHeight - 24) return;
    element.classList.add('motion-reveal');
    revealObserver.observe(element);
  });
}
configureMotion();
motionPreference.addEventListener('change', configureMotion);
// Anchor links must always expose their target immediately.
window.addEventListener('hashchange', () => {
  const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  target?.classList.add('is-visible');
  target?.querySelectorAll('.motion-reveal').forEach(element => element.classList.add('is-visible'));
});

// Dybdemåleren i skinnen viser hvor langt ned i snittet du har gravd.
const level = document.querySelector('.depth');
if (level) {
  let ticking = false;
  const updateLevel = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    level.style.setProperty('--scroll', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateLevel); } }, { passive: true });
  updateLevel();
}
