/* ============================================================
   VENKATESH GURUPRASAD — PERSONAL SITE · main.js
   ============================================================ */

// ---- THEME TOGGLE ----
(function () {
  const html = document.documentElement;
  let theme = html.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  html.setAttribute('data-theme', theme);

  const updateToggle = (btn, t) => {
    if (!btn) return;
    btn.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' mode');
    btn.innerHTML = t === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  };

  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    updateToggle(btn, theme);
    btn.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', theme);
      document.querySelectorAll('[data-theme-toggle]').forEach(b => updateToggle(b, theme));
    });
  });
})();

// ---- SCROLL-AWARE HEADER ----
(function () {
  const header = document.getElementById('site-header');
  if (!header) return;
  let last = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    last = y;
  }, { passive: true });
})();

// ---- MOBILE NAV ----
(function () {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });
})();

// ---- SEARCH ----
(function () {
  const searchToggle = document.getElementById('searchToggle');
  const searchBar = document.getElementById('searchBar');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if (!searchToggle || !searchBar) return;

  const searchData = [
    { title: 'AI-Powered Development the new Gold Standard', tags: 'AI ML Engineering 2025', url: 'article.html?id=ai-powered-development', excerpt: 'AI-driven development will redefine how software is built — faster innovation, lower costs, higher quality.' },
    { title: 'LLM on Structured Data Sets', tags: 'AI ML Data LLM 2024', url: 'article.html?id=llm-structured-data', excerpt: 'Current challenges and research directions for integrating LLMs with structured enterprise data.' },
    { title: 'LLMs and PDF Data Extraction', tags: 'AI ML Data LLM OCR 2023', url: 'article.html?id=llms-pdf-extraction', excerpt: 'Practical proposal for solving PDF data extraction using LLMs, with pitfalls and system design.' },
    { title: 'Self Service Analytics', tags: 'Data Analytics BI 2018', url: 'article.html?id=self-service-analytics', excerpt: 'What self-service analytics really means — beyond reporting to predictive insights.' },
    { title: 'Fundamentals of Deep Learning', tags: 'AI ML neural networks 2018', url: 'article.html?id=deep-learning', excerpt: 'Neural networks explained for non-technical leaders and product managers.' },
    { title: 'Contactless Payments Still Sucks', tags: 'FinTech payments 2018', url: 'article.html?id=contactless-payments', excerpt: 'A practitioner critique of contactless payment adoption and UX failures.' },
    { title: 'Kick Start Your Data Science Practice (Part 1)', tags: 'Data science 2017', url: 'article.html?id=data-science-1', excerpt: 'Building a data science capability from scratch — organizational readiness and executive sponsorship.' },
    { title: 'Kick Start Your Data Science Practice (Part 2)', tags: 'Data science tools 2017', url: 'article.html?id=data-science-2', excerpt: 'Tools, technologies, and building the right team composition.' },
    { title: 'The Power of Power BI', tags: 'Data BI Microsoft 2016', url: 'article.html?id=power-bi', excerpt: 'An early hands-on exploration of Microsoft Power BI capabilities and limitations.' },
    { title: 'Why You Need to Focus on Analytics', tags: 'Data analytics 2016', url: 'article.html?id=why-analytics', excerpt: 'A practical case for why data-driven decision-making must be a strategic priority.' },
    { title: 'Retail Experience Needs a Major Overhaul', tags: 'Retail AI data 2017', url: 'article.html?id=retail-overhaul', excerpt: 'Why traditional retailers are struggling and what a data-powered store experience looks like.' },
    { title: 'Solving Customer Refund Challenges', tags: 'FinTech payments 2017', url: 'article.html?id=customer-refunds', excerpt: 'Why getting a refund from a biller takes so long and how technology can solve it.' },
    { title: 'Experience at BAYADA Home Health Care', tags: 'career data governance AI 2023', url: 'experience.html', excerpt: 'Division Director — Head of Data Architecture & Governance at BAYADA.' },
    { title: 'Experience at Slync.io', tags: 'career product management logistics 2020', url: 'experience.html', excerpt: 'Director of Product Management — core orchestration platform.' },
    { title: 'Contact', tags: 'email LinkedIn connect', url: 'contact.html', excerpt: 'Get in touch via LinkedIn or email.' },
  ];

  const open = () => {
    searchBar.hidden = false;
    searchInput.focus();
  };

  const close = () => {
    searchBar.hidden = true;
    searchInput.value = '';
    searchResults.innerHTML = '';
  };

  searchToggle.addEventListener('click', open);
  searchClose && searchClose.addEventListener('click', close);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open(); }
  });

  searchInput && searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q || q.length < 2) { searchResults.innerHTML = ''; return; }
    const hits = searchData.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.tags.toLowerCase().includes(q) ||
      d.excerpt.toLowerCase().includes(q)
    ).slice(0, 6);

    if (!hits.length) {
      searchResults.innerHTML = '<p style="padding: var(--space-3) 0; font-size: var(--text-sm); color: var(--color-text-muted);">No results found.</p>';
      return;
    }

    searchResults.innerHTML = hits.map(h => `
      <a href="${h.url}" class="search-result-item" style="display:block; text-decoration:none; color:inherit;">
        <div class="search-result-title">${h.title}</div>
        <div class="search-result-excerpt">${h.excerpt}</div>
      </a>
    `).join('');
  });
})();

// ---- INTERSECTION OBSERVER: Fade-in cards ----
(function () {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.article-card, .rec-card, .timeline-body, .stat-card').forEach(el => {
    // Only apply if not already animated by CSS
    if (!el.style.animationName) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      obs.observe(el);
    }
  });
})();
