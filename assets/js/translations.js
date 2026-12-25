'use strict';

/**
 * BetterAnao EN / FIL / ILO Language Switcher
 * Supports English (en), Filipino (fil), and Ilocano (ilo) — predominant native language of Anao, Tarlac.
 */
(function initTranslations() {
  const translations = {
    en: {
      'nav-about': 'About',
      'nav-services': 'Services',
      'nav-transparency': 'Transparency',
      'nav-barangays': 'Barangays',
      'nav-gis': 'GIS Map',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Municipality of Anao, Tarlac · Region III · ZIP 2310',
      'hero-welcome': 'Welcome to Anao, Tarlac',
      'hero-subtitle': 'The Ylang-Ylang Capital of Tarlac — explore verified citizen services, 18-barangay open data, BLGF fiscal transparency, and live emergency hotlines for Anaoeños.',
      'hero-cta-services': 'Explore Services',
      'hero-cta-transparency': 'Public Transparency',
      'mayors-kicker': 'Civic Heritage',
      'mayors-title': 'Historical Mayors of Anao, Tarlac',
      'mayors-lead': 'Chronological record of verified municipal chief executives from 1938 to the incumbent 2025–2028 administration.',
      'history-kicker': 'Local Heritage',
      'history-title': 'Brief History of Anao, Tarlac',
      'history-lead': 'From an 1835 Ilocano settlement along balete-lined creeks to the Ylang-Ylang Capital of Tarlac and a 4th Class Municipality.',
    },
    fil: {
      'nav-about': 'Tungkol',
      'nav-services': 'Serbisyo',
      'nav-transparency': 'Transparensiya',
      'nav-barangays': 'Mga Barangay',
      'nav-gis': 'Mapa (GIS)',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Bayan ng Anao, Tarlac · Rehiyon III · ZIP 2310',
      'hero-welcome': 'Maligayang Pagdating sa Anao, Tarlac',
      'hero-subtitle': 'Ang Ylang-Ylang Capital ng Tarlac — tuklasin ang mga beripikadong serbisyo, datos ng 18 barangay, ulat-pananalapi ng BLGF, at mga hotline para sa mga Anaoeño.',
      'hero-cta-services': 'Mga Serbisyo',
      'hero-cta-transparency': 'Transparensiya',
      'mayors-kicker': 'Kasaysayang Sibiko',
      'mayors-title': 'Mga Naging Alkalde ng Anao, Tarlac',
      'mayors-lead': 'Kronolohikal na tala ng mga beripikadong Punong Bayan mula 1938 hanggang sa kasalukuyang administrasyong 2025–2028.',
      'history-kicker': 'Pamanang Lokal',
      'history-title': 'Maikling Kasaysayan ng Anao, Tarlac',
      'history-lead': 'Mula sa paninirahan ng mga Ilokano noong 1835 hanggang maging Ylang-Ylang Capital ng Tarlac at 4th Class na Bayan.',
    },
    ilo: {
      'nav-about': 'Maipapan',
      'nav-services': 'Serbisio',
      'nav-transparency': 'Transparensia',
      'nav-barangays': 'Barangay',
      'nav-gis': 'Mapa (GIS)',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Ili ti Anao, Tarlac · Rehion III · ZIP 2310',
      'hero-welcome': 'Naragsak nga Isasangbay iti Anao, Tarlac',
      'hero-subtitle': 'Ti Ylang-Ylang Capital ti Tarlac — kitaen dagiti beripikado a serbisio, datos dagiti 18 a barangay, transparensia ti BLGF, ken hotlines para kadagiti Anaoeño.',
      'hero-cta-services': 'Kitaen dagiti Serbisio',
      'hero-cta-transparency': 'Transparensia ti Publiko',
      'mayors-kicker': 'Pakasaritaan ti Ili',
      'mayors-title': 'Dagiti Nagbalin a Mayor ti Anao, Tarlac',
      'mayors-lead': 'Kronolohikal a listaan dagiti beripikado a Mayor ti ili manipud 1938 agingga iti agdama a termino a 2025–2028.',
      'history-kicker': 'Tawid ti Ili',
      'history-title': 'Ababa a Pakasaritaan ti Anao, Tarlac',
      'history-lead': 'Manipud iti panagnaed dagiti Ilokano idi 1835 agingga a nagbalin a Ylang-Ylang Capital ti Tarlac ken 4th Class nga Ili.',
    },
  };

  const phraseTranslations = {
    fil: {
      'June 30, 2022–Present': 'Hunyo 30, 2022–Kasalukuyan',
      '1835 (Early Settlement)': '1835 (Unang Paninirahan)',
      'March 16, 1870 (Municipal Independence)': 'Marso 16, 1870 (Pagsasarili Bilang Bayan)',
      '1994 (Ylang-Ylang Industry Launch)': '1994 (Industriya ng Ylang-Ylang)',
      '2024–2025 (4th Class Reclassification)': '2024–2025 (Pagtaas sa 4th Class)',
    },
    ilo: {
      'June 30, 2022–Present': 'Hunio 30, 2022–Agdama',
      '1835 (Early Settlement)': '1835 (Umuna a Panagnaed)',
      'March 16, 1870 (Municipal Independence)': 'Marso 16, 1870 (Panagwaywayas kas Ili)',
      '1994 (Ylang-Ylang Industry Launch)': '1994 (Industria ti Ylang-Ylang)',
      '2024–2025 (4th Class Reclassification)': '2024–2025 (Panagngato iti 4th Class)',
    },
  };

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang === 'en' ? 'en' : lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-phrase]').forEach((el) => {
      const base = el.getAttribute('data-i18n-phrase');
      if (lang === 'en') {
        el.textContent = base;
      } else {
        const mapped = phraseTranslations[lang] && phraseTranslations[lang][base];
        el.textContent = mapped || base;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('ba_lang', lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang') || 'en');
    });
  });

  let saved = 'en';
  try {
    saved = localStorage.getItem('ba_lang') || 'en';
  } catch (_) {
    saved = 'en';
  }
  if (!translations[saved]) saved = 'en';
  applyLanguage(saved);

  window.setBetterAnaoLang = applyLanguage;
})();
