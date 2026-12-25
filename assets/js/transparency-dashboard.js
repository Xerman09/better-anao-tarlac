'use strict';

/**
 * BetterAnao Transparency Dashboard
 * Handles BLGF Fiscal Summary / PhilGEPS / DPWH Tarlac 1st DEO 2-Pane Leaflet Explorer / COA Tabs.
 * Guardrail G1: Strictly verified DPWH Tarlac 1st DEO Contract IDs explicitly naming Anao, Tarlac.
 */
(function initTransparencyDashboard() {
  const tabButtons = document.querySelectorAll('[data-trans-tab]');
  const tabPanels = document.querySelectorAll('[data-trans-panel]');
  const dpwhListEl = document.getElementById('dpwh-project-list');
  const dpwhMapEl = document.getElementById('dpwh-leaflet-map');

  const DPWH_PROJECTS = [
    {
      id: '25CJ0103',
      title: 'Construction of Access Road going to Anao TPLEX, Phase F, Anao, Tarlac',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'TPLEX Access Road',
      coords: [15.7275, 120.6145],
      route: [
        [15.7298, 120.6262],
        [15.7275, 120.6145],
        [15.7248, 120.6015],
      ],
      notes: 'Contractor: L.S.D. Construction & Supplies · Contract Cost: ₱56,930,699.18 (Contract Agreement signed Feb. 14, 2025). Source: dpwh.gov.ph.',
    },
    {
      id: '24CJ0209',
      title: 'Construction of Anao-Ramos Bypass/Diversion Road, Anao, Tarlac (Package C)',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'Bypass / Diversion Road',
      coords: [15.7165, 120.6265],
      route: [
        [15.7285, 120.6260],
        [15.7165, 120.6265],
        [15.7065, 120.6285],
      ],
      notes: 'Anao-Ramos diversion corridor improving southern Tarlac connectivity. Source: dpwh.gov.ph (2024–2026 Abstract of Bids Archive).',
    },
    {
      id: '24CJ0206',
      title: 'Construction of Access Road leading to Anao TPLEX (Segment D), Tarlac',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'TPLEX Access Road',
      coords: [15.7315, 120.6195],
      route: [
        [15.7330, 120.6240],
        [15.7315, 120.6195],
        [15.7290, 120.6115],
      ],
      notes: 'Segment D of the Anao TPLEX access road network under DPWH Tarlac 1st DEO. Source: dpwh.gov.ph.',
    },
    {
      id: '23CJ0302',
      title: 'Repair of Classrooms, Dolores Ongsiako CES, Anao, Tarlac',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'School Infrastructure',
      coords: [15.72922, 120.62601],
      notes: 'Brgy. Poblacion, Anao, Tarlac (DepEd ID 106305). Notice to Proceed issued Jan. 10, 2024. Source: dpwh.gov.ph.',
    },
    {
      id: '23CJ0282',
      title: 'Repair of 1STY6CL Bantog ES, Anao, Tarlac',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'School Infrastructure',
      coords: [15.77015, 120.62255],
      notes: 'Brgy. Bantog, Anao, Tarlac (DepEd ID 106306). Contract of Agreement signed Aug. 22, 2023. Source: dpwh.gov.ph.',
    },
  ];

  let dpwhMap = null;
  const markers = new Map();

  function initDpwhMap() {
    if (!dpwhMapEl || typeof window.L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(() => dpwhMap.invalidateSize(), 60);
      return;
    }

    dpwhMap = window.L.map(dpwhMapEl, {
      center: [15.7303, 120.6264],
      zoom: 13,
      scrollWheelZoom: false,
    });

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(dpwhMap);

    DPWH_PROJECTS.forEach((proj) => {
      if (proj.route) {
        window.L.polyline(proj.route, {
          color: '#0032a0',
          weight: 4,
          opacity: 0.85,
        }).addTo(dpwhMap);
      }

      const marker = window.L.circleMarker(proj.coords, {
        radius: 8,
        fillColor: '#f2c91d',
        color: '#002370',
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(dpwhMap);

      const popupEl = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = proj.title;
      const meta = document.createElement('div');
      meta.style.fontSize = '0.82rem';
      meta.style.marginTop = '4px';
      meta.textContent = `Contract ID: ${proj.id} · ${proj.office}`;
      const desc = document.createElement('p');
      desc.style.fontSize = '0.8rem';
      desc.style.margin = '6px 0 0';
      desc.textContent = proj.notes;
      popupEl.appendChild(strong);
      popupEl.appendChild(meta);
      popupEl.appendChild(desc);

      marker.bindPopup(popupEl);
      markers.set(proj.id, marker);
    });

    setTimeout(() => dpwhMap.invalidateSize(), 120);
  }

  function renderDpwhList() {
    if (!dpwhListEl) return;
    dpwhListEl.textContent = '';

    DPWH_PROJECTS.forEach((proj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'project-item' + (idx === 0 ? ' active' : '');

      const code = document.createElement('span');
      code.className = 'search-result-cat';
      code.textContent = proj.id;

      const title = document.createElement('strong');
      title.style.display = 'block';
      title.style.marginTop = '0.35rem';
      title.textContent = proj.title;

      const note = document.createElement('small');
      note.style.display = 'block';
      note.style.color = '#475569';
      note.style.marginTop = '0.25rem';
      note.textContent = `${proj.category} · ${proj.office}`;

      btn.appendChild(code);
      btn.appendChild(title);
      btn.appendChild(note);

      btn.addEventListener('click', () => {
        dpwhListEl.querySelectorAll('.project-item').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        if (dpwhMap) {
          dpwhMap.setView(proj.coords, 14, { animate: true });
          const m = markers.get(proj.id);
          if (m) m.openPopup();
        }
      });

      dpwhListEl.appendChild(btn);
    });
  }

  renderDpwhList();

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-trans-tab');
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const show = panel.getAttribute('data-trans-panel') === target;
        panel.hidden = !show;
      });
      if (target === 'dpwh') {
        initDpwhMap();
      }
    });
  });
})();
