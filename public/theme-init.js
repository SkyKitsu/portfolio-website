(function () {
  try {
    var savedTheme = localStorage.getItem('mf-theme');
    var prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme =
      savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : prefersDark
          ? 'dark'
          : 'light';
    var root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);

    var savedLang = localStorage.getItem('mf-lang');
    if (savedLang === 'id' || savedLang === 'en') {
      root.setAttribute('lang', savedLang);
    }
  } catch (_) {
    // Ignore storage errors
  }
})();
