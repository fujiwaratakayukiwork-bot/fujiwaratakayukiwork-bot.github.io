const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');
const mobileQuery = window.matchMedia('(max-width: 640px)');

function closeMenu({ restoreFocus = false } = {}) {
  header.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'メニューを開く');

  if (restoreFocus) {
    menuButton.focus();
  }
}

menuButton.addEventListener('click', () => {
  const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';

  if (!willOpen) {
    closeMenu();
    return;
  }

  header.classList.add('menu-open');
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'メニューを閉じる');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a') && mobileQuery.matches) {
    closeMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu({ restoreFocus: true });
  }
});

document.addEventListener('click', (event) => {
  if (mobileQuery.matches && !header.contains(event.target)) {
    closeMenu();
  }
});

mobileQuery.addEventListener('change', () => closeMenu());

// Let the header move out of the way during reading. Never hide a focused menu.
header.classList.add('can-hide');
function showNavigationTarget() {
  if (location.hash !== '#primary-navigation') return;
  header.classList.remove('is-away');
  if (mobileQuery.matches && !header.classList.contains('menu-open')) menuButton.click();
}
window.addEventListener('hashchange', showNavigationTarget);
showNavigationTarget();

let lastPosition = 0;
window.addEventListener('scroll', () => {
  const current = Math.max(0, window.scrollY);
  if (current > 70 && Math.abs(current - lastPosition) < 10) return;
  header.classList.toggle('is-away', current > 70 && current > lastPosition);
  lastPosition = current;
}, { passive: true });

const career = document.querySelector('#career');
const topics = document.querySelector('.contact-topics');
if (career && topics) {
  function followSection() {
    const hash = location.hash;
    if (hash === '#career') career.open = true;
    if (hash === '#contact' || hash === '#contact-technical') {
      const value = hash === '#contact-technical' ? 'technical' : 'company';
      topics.querySelector('input[value="' + value + '"]').checked = true;
    }
  }

  career.open = !mobileQuery.matches || location.hash === '#career';
  mobileQuery.addEventListener('change', () => {
    if (!mobileQuery.matches) career.open = true;
  });
  followSection();
  window.addEventListener('hashchange', followSection);
  window.addEventListener('pageshow', followSection);
  topics.addEventListener('change', (event) => {
    if (location.hash === '#contact' || location.hash === '#contact-technical') {
      const hash = event.target.value === 'technical' ? '#contact-technical' : '#contact';
      history.replaceState(history.state, '', hash);
    }
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('heading-enter');
      observer.unobserve(target);
    }
  });
  document.querySelectorAll('section h2, footer h2').forEach(heading => observer.observe(heading));
}
