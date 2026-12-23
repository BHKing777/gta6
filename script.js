(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  const cards = [...document.querySelectorAll('.character-card')];
  const activateCard = card => {
    const active = !card.classList.contains('active');
    cards.forEach(item => item.classList.remove('active'));
    if (active) card.classList.add('active');
  };
  cards.forEach(card => {
    card.addEventListener('click', () => activateCard(card));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activateCard(card); }
    });
  });

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox.querySelector('img');
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.showModal();
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

  const trailerDialog = document.querySelector('.trailer-dialog');
  const trailerFrame = trailerDialog.querySelector('iframe');
  document.querySelector('.play-button').addEventListener('click', () => {
    trailerFrame.src = 'https://www.youtube-nocookie.com/embed/QdBZY2fkU-0?autoplay=1&rel=0';
    trailerDialog.showModal();
  });
  const closeTrailer = () => { trailerDialog.close(); trailerFrame.src = ''; };
  trailerDialog.querySelector('.lightbox-close').addEventListener('click', closeTrailer);
  trailerDialog.addEventListener('click', event => { if (event.target === trailerDialog) closeTrailer(); });
  trailerDialog.addEventListener('close', () => { trailerFrame.src = ''; });
})();
