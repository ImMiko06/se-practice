const copy = window.portfolioCopy;
const langNames = window.portfolioLangNames;

function applyLanguage(lang) {
  const status = document.getElementById('language-status');
  if (!copy[lang]) {
    status.textContent = copy[document.documentElement.lang].languageError;
    return;
  }
  status.textContent = '';

  document.documentElement.lang = lang;
  document.title = `Yelemes Meyirzhan - ${langNames[lang]}`;
  document.querySelector('meta[name="description"]').content = copy[lang].heroText;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const translated = copy[lang][key];
    if (translated === undefined) return;

    // Keep the decorative arrow span (aria-hidden) when translating the source link.
    const decorativeArrow = element.querySelector('span[aria-hidden="true"]');
    if (decorativeArrow && element.firstChild?.nodeType === Node.TEXT_NODE) {
      element.firstChild.nodeValue = `${translated} `;
    } else {
      element.textContent = translated;
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
    element.dataset.i18nAttr.split(',').forEach((pair) => {
      const [attribute, key] = pair.split(':');
      if (copy[lang][key]) element.setAttribute(attribute, copy[lang][key]);
    });
  });

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

const menuButton = document.getElementById('menu-button');
const navigation = document.getElementById('main-nav');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
