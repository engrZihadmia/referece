(function () {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  const form = document.querySelector('[data-contact-form]');
  const formNote = document.querySelector('[data-form-note]');
  const selects = document.querySelectorAll('[data-finder-select]');
  const recTitle = document.querySelector('[data-rec-title]');
  const recText = document.querySelector('[data-rec-text]');

  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);

  function themeIcon() {
    return theme === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function syncToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    toggle.innerHTML = themeIcon();
  }

  syncToggle();

  toggle?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    syncToggle();
  });

  menuToggle?.addEventListener('click', () => {
    const next = nav?.getAttribute('data-open') !== 'true';
    nav?.setAttribute('data-open', String(next));
    menuToggle.setAttribute('aria-expanded', String(next));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.setAttribute('data-open', 'false');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const recommendations = {
    'new-player-local': [
      'Beginner-friendly IQ clinic',
      'Start with a short fundamentals clinic that teaches positioning, partner communication, and the decisions behind each shot.'
    ],
    'new-player-facility': [
      'Onboarding workshop for new players',
      'Create a facility-ready beginner pathway so first-timers feel welcomed, organized, and ready to join future play.'
    ],
    'new-player-event': [
      'Intro round-robin experience',
      'Pair a light teaching block with a structured mini-event so newer players can learn and play without confusion.'
    ],
    'competitive-local': [
      'Match IQ clinic',
      'Focus on court positioning, shot selection, partner roles, and competition habits players can use in league matches.'
    ],
    'competitive-facility': [
      'League structure tune-up',
      'Use ratings guidance, division planning, player flow, and communication templates to reduce chaos and raise credibility.'
    ],
    'competitive-event': [
      'Tournament support package',
      'Plan formats, brackets, player movement, and day-of operations so competitors get a polished event from check-in to medals.'
    ],
    'organizer-local': [
      'Community play blueprint',
      'Build consistent open-play formats, beginner lanes, and skill-based rotations that help casual courts become thriving hubs.'
    ],
    'organizer-facility': [
      'Facility programming sprint',
      'Design clinics, leagues, onboarding, and social play around your court capacity and local player mix.'
    ],
    'organizer-event': [
      'End-to-end event operations',
      'Let DinkIQ handle the structure, flow, rating guidance, and player communication while you focus on the community energy.'
    ]
  };

  function updateRecommendation() {
    const values = Array.from(selects).map((select) => select.value);
    const key = values.slice(0, 2).join('-');
    const match = recommendations[key] || recommendations['competitive-local'];
    if (recTitle && recText) {
      recTitle.textContent = match[0];
      recText.textContent = match[1];
    }
  }

  selects.forEach((select) => select.addEventListener('change', updateRecommendation));
  updateRecommendation();

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!formNote) return;
    formNote.textContent = 'Thanks. In Squarespace, connect this form to email, Google Sheets, or your CRM.';
    form.reset();
  });
})();
