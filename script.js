// Contact form: checks the fields, then sends the message.
(function () {
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  const sent = document.getElementById('form-sent');
  const button = form.querySelector('.btn');
  const EMAIL = 'susan@cwr-us.com';
  form.noValidate = true;

  const value = (name) => form.elements[name].value.trim();
  const checks = {
    name: () => value('name') !== '',
    email: () => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value('email')),
    message: () => value('message') !== '',
  };

  function check(name) {
    const ok = checks[name]();
    form.elements[name].setAttribute('aria-invalid', String(!ok));
    document.getElementById('err-' + name).hidden = ok;
    return ok;
  }

  // Once a field has been marked, clear the mark as soon as it is fixed.
  Object.keys(checks).forEach((name) => {
    form.elements[name].addEventListener('input', () => {
      if (form.elements[name].getAttribute('aria-invalid') === 'true') check(name);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    note.textContent = '';
    const bad = Object.keys(checks).filter((name) => !check(name));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    if (form.elements._gotcha.value) return; // filled in only by spam bots

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      const lines = [value('message'), '', value('name'), value('email'), value('phone')];
      location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent((value('reason') || 'A message') + ' (from your website)') +
        '&body=' + encodeURIComponent(lines.join('\r\n').trim());
      note.textContent = 'Your email app should open with your message ready to send. If it doesn’t, write to me at ' + EMAIL + '.';
      return;
    }

    button.disabled = true;
    try {
      const reply = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!reply.ok) throw new Error('Status ' + reply.status);
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    } catch (error) {
      note.textContent = 'That didn’t go through. Please write to me at ' + EMAIL + '.';
    } finally {
      button.disabled = false;
    }
  });
})();

// The telephone on the desk rings each time it comes into view,
// and again when someone points at or taps the drawing.
// People who ask their device for less motion get a still picture.
(function () {
  const art = document.querySelector('.desk-art');
  if (!art || !art.getAnimations || !('IntersectionObserver' in window)) return;
  const phone = art.querySelector('.hand');
  const rings = art.getAnimations({ subtree: true });
  if (!phone || !rings.length) return;
  const QUIET = 500; // the part of the built-in delay to skip, in milliseconds
  let visible = false;

  rings.forEach((a) => a.cancel());

  function ring(from) {
    if (document.hidden || rings.some((a) => a.playState === 'running')) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rings.forEach((a) => { a.play(); a.currentTime = from; });
  }

  new IntersectionObserver((entries) => {
    const now = entries[entries.length - 1].isIntersecting;
    if (now && !visible) ring(QUIET);
    visible = now;
  }, { threshold: 0.6 }).observe(phone);

  // A page opened in a background tab rings when the tab is first looked at.
  document.addEventListener('visibilitychange', () => { if (visible) ring(QUIET); });
  art.addEventListener('pointerenter', () => ring(900));
  art.addEventListener('click', () => ring(900));
})();

// Navigation: underlines the section on screen, and closes the phone menu
// after a choice, a tap elsewhere, or the Escape key.
(function () {
  const menu = document.querySelector('.drop');
  const button = menu.querySelector('summary');
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; button.focus(); }
  });

  if (!('IntersectionObserver' in window)) return;
  const links = [...document.querySelectorAll('.top-bar nav a')];
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      links.filter((a) => a.hash === '#' + entry.target.id).forEach((a) => {
        if (entry.isIntersecting) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-40% 0px -59% 0px' });
  ['employers', 'candidates', 'about', 'contact'].forEach((id) => watcher.observe(document.getElementById(id)));
})();

// The quotes are a stop for the Tab key only where they can be swiped.
(function () {
  const quotes = document.querySelector('.ql');
  const update = () => {
    if (quotes.scrollWidth > quotes.clientWidth + 1) quotes.tabIndex = 0;
    else quotes.removeAttribute('tabindex');
  };
  update();
  addEventListener('resize', update);
})();
