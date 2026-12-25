'use strict';

/**
 * BetterAnao Global Search Index (Ctrl+K / Cmd+K)
 * Indexes all 18 official barangays (PSA 2020/2024 + COMELEC 2025), 2025-2028 officials,
 * 7 DepEd public schools, frontline offices, verified landmarks, and hotlines.
 * Strictly Municipality of Anao, Tarlac (ZIP 2310, PSGC 0306901000).
 */
(function initGlobalSearch() {
  const SEARCH_INDEX = [
    // 18 Official Barangays (PSA 2020 = 12,208 | PSA 2024 = 12,865 | COMELEC 2025 = 8,620)
    { title: 'Barangay Baguindoc', meta: 'Pop 447 (2024) · 415 (2020) · 296 voters · Rural (west border)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Baguindoc' },
    { title: 'Barangay Bantog', meta: 'Pop 605 (2024) · 616 (2020) · 419 voters · Bantog ES', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Bantog' },
    { title: 'Barangay Campos', meta: 'Pop 429 (2024) · 387 (2020) · 274 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Campos' },
    { title: 'Barangay Carmen', meta: 'Pop 824 (2024) · 798 (2020) · 561 voters · East border', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Carmen' },
    { title: 'Barangay Casili', meta: 'Pop 1,087 (2024) · 1,037 (2020) · 684 voters · 4th largest (Casili ES)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Casili' },
    { title: 'Barangay Don Ramon', meta: 'Pop 461 (2024) · 445 (2020) · 349 voters · South of Poblacion', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Don Ramon' },
    { title: 'Barangay Hernando', meta: 'Pop 516 (2024) · 458 (2020) · 351 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Hernando' },
    { title: 'Barangay Poblacion', meta: 'Pop 411 (2024) · 372 (2020) · 300 voters · Town Center / Municipal Hall', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Poblacion' },
    { title: 'Barangay Rizal', meta: 'Pop 926 (2024) · 879 (2020) · 562 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Rizal' },
    { title: 'Barangay San Francisco East', meta: 'Pop 698 (2024) · 641 (2020) · 444 voters · San Francisco ES', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Francisco East' },
    { title: 'Barangay San Francisco West', meta: 'Pop 1,233 (2024) · 1,168 (2020) · 825 voters · 2nd largest (Welcome Arch)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Francisco West' },
    { title: 'Barangay San Jose North', meta: 'Pop 432 (2024) · 409 (2020) · 344 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Jose North' },
    { title: 'Barangay San Jose South', meta: 'Pop 491 (2024) · 462 (2020) · 358 voters · San Jose ES', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Jose South' },
    { title: 'Barangay San Juan', meta: 'Pop 461 (2024) · 449 (2020) · 372 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Juan' },
    { title: 'Barangay San Roque', meta: 'Pop 937 (2024) · 917 (2020) · 653 voters · 5th largest (NE border)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Roque' },
    { title: 'Barangay Santo Domingo', meta: 'Pop 480 (2024) · 450 (2020) · 346 voters · AWSS TG-56 water source', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Santo Domingo' },
    { title: 'Barangay Sinense', meta: 'Pop 1,298 (2024) · 1,227 (2020) · 827 voters · Largest barangay (Dagundon ES)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Sinense' },
    { title: 'Barangay Suaverdez', meta: 'Pop 1,129 (2024) · 1,078 (2020) · 655 voters · 3rd largest (north border)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Suaverdez' },

    // 2025-2028 Elected Officials (COMELEC May 12, 2025)
    { title: 'Hon. Gian Pierre "Jappy" O. De Dios', meta: 'Municipal Mayor (2025–2028) · NPC · 3,939 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Concepcion "Ching" C. Almazan', meta: 'Municipal Vice Mayor (2025–2028) · PFP · 4,331 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Jaime D. Cojuangco', meta: 'Representative, 1st Legislative District of Tarlac (NPC)', category: 'Official', href: '#about-anao' },
    { title: 'Hon. Arnel S. Oliveros', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 4,347 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Perlita "Perly" Baguisi-Cajulao', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 3,897 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Nathaniel Angelo "Nathan" P. Macayanan', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 3,561 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Wilmar J. Tabile', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 3,500 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Carlito "Boyong" Barnachia Santos', meta: 'Sangguniang Bayan Member (2025–2028) · PFP · 3,368 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Edgardo "Edgar" S. Felipe', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 3,154 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Joel I. Dela Cruz', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 2,885 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Rio Santiago-Pagodon', meta: 'Sangguniang Bayan Member (2025–2028) · IND · 2,353 votes', category: 'Official', href: '#leadership-section' },

    // DepEd Public Schools (SDO Tarlac Province — Anao District)
    { title: 'Anao National High School', meta: 'DepEd ID 300946 · Brgy. Poblacion, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'Dolores Ongsiako Central Elementary School', meta: 'DepEd ID 106305 · Brgy. Poblacion, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'Bantog Elementary School', meta: 'DepEd ID 106306 · Brgy. Bantog, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'Casili Elementary School', meta: 'DepEd ID 106307 · Brgy. Casili, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'San Francisco Elementary School', meta: 'DepEd ID 106308 · Brgy. San Francisco East, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'San Jose Elementary School', meta: 'DepEd ID 106309 · Brgy. San Jose South, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'Dagundon Elementary School', meta: 'DepEd ID 160004 · Brgy. Sinense, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'Anao Catholic School', meta: 'Private School · Brgy. Poblacion, Anao, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'New Life Learning School of San Roque', meta: 'Private School · Brgy. San Roque, Anao, Tarlac', category: 'School', href: '#gis-directory' },

    // Frontline Offices & Services
    { title: 'Civil Registry (LCRO)', meta: 'Municipal Hall, Brgy. Poblacion · (045) 606-9011 · Birth/Marriage/Death certificates', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Business Permits & Licensing (eBPLS)', meta: 'anaotarlac.gov.ph · Business registration & renewals', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Municipal Treasurer (MTO) & RPT', meta: 'Real Property Tax & municipal treasury · (045) 606-9011', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Anao Rural Health Unit (RHU)', meta: 'DOH000000000003157 · 0928-330-8840 · anaorhu@gmail.com', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Social Services (MSWDO) & PESO', meta: 'Municipal Hall · pesoanaotarlac@gmail.com', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'MDRRMO Anao Disaster Readiness', meta: '0939-349-0511 · Emergency response & advisories', category: 'Service', href: '#municipal-services-gateway' },

    // Transparency & Data
    { title: 'BLGF CY 2024 Fiscal Transparency', meta: 'Revenue ₱106.8M · Expenditure ₱106.3M · 4th Class Municipality', category: 'Transparency', href: '#transparency-dashboard' },
    { title: 'DPWH Tarlac 1st DEO Contracts Map', meta: '25CJ0103, 24CJ0209, 24CJ0206, 23CJ0302, 23CJ0282 (Anao, Tarlac)', category: 'Transparency', href: '#transparency-dashboard' },
    { title: 'COA Annual Audit Reports & PhilGEPS', meta: 'Official coa.gov.ph & anaotarlac.gov.ph Transparency Seal links', category: 'Transparency', href: '#transparency-dashboard' },

    // Verified Landmarks
    { title: 'Anao Municipal Hall & Town Plaza', meta: 'Brgy. Poblacion · Dr. Jose Rizal & Ninoy Aquino Statues', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Saint John Nepomucene Parish Church', meta: 'Brgy. Poblacion · Diocese of Tarlac · Feast: May 16', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Iglesia Filipina Independiente (IFI) Church', meta: 'Brgy. Poblacion, Anao, Tarlac', category: 'Landmark', href: '#landmarks-section' },
    { title: 'San Francisco Shrine (IFI)', meta: 'Brgy. San Francisco West, Anao, Tarlac', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Anao Public Market', meta: 'Brgy. Poblacion · Municipal commerce hub', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Anao Welcome Arch', meta: 'Brgy. San Francisco West · Gateway to Ylang-Ylang Capital', category: 'Landmark', href: '#landmarks-section' },

    // Hotlines & Utilities
    { title: 'PNP Anao Municipal Police Station', meta: '0998-598-5478 · 24/7 Police Assistance', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'MDRRMO Anao & Tarlac PDRRMO', meta: 'MDRRMO 0939-349-0511 · Tarlac PDRRMO 0908-887-2339', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'Anao Water Supply System (AWSS / MEMO)', meta: 'Municipal Hall (045) 606-9011 · Source: TG-56 Brgy. Santo Domingo', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'TARELCO I Electric Cooperative', meta: 'Main (045) 931-1000 / 0947-993-0551 · Paniqui (045) 931-0230 · Moncada (045) 606-5324', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'Nearest Hospitals (Moncada & Tarlac City)', meta: 'Cojuangco District Hospital 0998-593-4277 · Tarlac Provincial Hospital (045) 491-8970', category: 'Hotline', href: '#emergency-hotlines-directory' },
  ];

  const overlay = document.getElementById('global-search-modal');
  const input = document.getElementById('global-search-input');
  const resultsList = document.getElementById('global-search-results');
  const closeBtn = document.getElementById('global-search-close');
  const openBtn = document.getElementById('open-global-search');

  if (!overlay || !input || !resultsList) return;

  function renderResults(query) {
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        ).slice(0, 12)
      : SEARCH_INDEX.slice(0, 8);

    resultsList.textContent = '';

    if (matches.length === 0) {
      const li = document.createElement('li');
      li.style.padding = '1rem';
      li.style.color = '#475569';
      li.textContent = `No verified Anao, Tarlac entries matched "${query}".`;
      resultsList.appendChild(li);
      return;
    }

    for (const item of matches) {
      const li = document.createElement('li');
      li.className = 'search-result-item';
      const a = document.createElement('a');
      a.href = item.href;

      const textWrap = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      strong.style.display = 'block';
      const small = document.createElement('small');
      small.textContent = item.meta;
      small.style.color = '#475569';
      textWrap.appendChild(strong);
      textWrap.appendChild(small);

      const cat = document.createElement('span');
      cat.className = 'search-result-cat';
      cat.textContent = item.category;

      a.appendChild(textWrap);
      a.appendChild(cat);
      a.addEventListener('click', () => {
        closeModal();
        if (item.brgy && typeof window.selectAnaoBarangay === 'function') {
          window.selectAnaoBarangay(item.brgy);
        }
      });

      li.appendChild(a);
      resultsList.appendChild(li);
    }
  }

  function openModal(initialQuery) {
    overlay.hidden = false;
    if (typeof initialQuery === 'string') input.value = initialQuery;
    renderResults(input.value);
    setTimeout(() => input.focus(), 10);
  }

  function closeModal() {
    overlay.hidden = true;
  }

  window.openBetterAnaoSearch = openModal;

  if (openBtn) {
    openBtn.addEventListener('click', () => openModal(''));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  input.addEventListener('input', () => renderResults(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.hidden) openModal('');
      else closeModal();
    } else if (e.key === 'Escape' && !overlay.hidden) {
      closeModal();
    }
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
