const menuToggle = document.querySelector('.menu-toggle');
const navDrawer = document.querySelector('#nav-drawer');
const navLinks = navDrawer.querySelectorAll('.nav-link');

function openMenu() {
  menuToggle.setAttribute('aria-expanded', 'true');
  navDrawer.hidden = false;
  // Trigger reflow so CSS transition plays smoothly
  requestAnimationFrame(() => {
    navDrawer.classList.add('is-open');
  });
}

function closeMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute('aria-expanded', 'false');
  navDrawer.classList.remove('is-open');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    navDrawer.hidden = true;
  } else {
    navDrawer.addEventListener(
      'transitionend',
      () => {
        if (menuToggle.getAttribute('aria-expanded') === 'false') {
          navDrawer.hidden = true;
        }
      },
      { once: true }
    );
  }

  if (returnFocus) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Close on Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu({ returnFocus: true });
  }
});

// Close when clicking outside the drawer or toggle button
document.addEventListener('click', (event) => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (!isOpen) return;

  const clickedInsideDrawer = navDrawer.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideDrawer && !clickedToggle) {
    closeMenu();
  }
});

// Close when selecting a navigation link
navLinks.forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});