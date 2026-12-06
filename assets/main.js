(() => {
  document.documentElement.classList.add('js-enabled');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(expanded));
    nav.classList.toggle('open', expanded);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
  document.querySelector('#year').textContent = new Date().getFullYear();

  const contactForm = document.querySelector('.contact-form');
  const formLink = contactForm.querySelector('.contact-form-link');
  function loadContactForm() {
    if (!contactForm.open) return;

    const source = new URL(formLink.href);
    source.searchParams.set('embedded', 'true');
    const frame = document.createElement('iframe');
    frame.className = 'contact-form-frame';
    frame.title = 'కథలు, సహకారాల కోసం సంప్రదింపు ఫారం';
    frame.src = source.href;
    formLink.before(frame);
    contactForm.removeEventListener('toggle', loadContactForm);
  }
  contactForm.addEventListener('toggle', loadContactForm);
  loadContactForm();
})();
