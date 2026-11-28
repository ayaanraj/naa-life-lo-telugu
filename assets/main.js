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
  const configuredUrl = window.SITE_CONFIG?.googleFormEmbedUrl;
  if (!configuredUrl) return;
  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || !/^\/forms\/(?:d|u)\//.test(url.pathname)) return;
    url.searchParams.set('embedded', 'true');
    document.querySelector('#contact-frame').src = url.href;
    url.searchParams.delete('embedded');
    document.querySelector('#form-direct').href = url.href;
    document.querySelector('#form-placeholder').hidden = true;
    document.querySelector('#live-form').hidden = false;
  } catch {
    // Preserve the honest placeholder if a form URL is missing or invalid.
  }
})();
