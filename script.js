// Nora Okorodudu Portfolio
// =========================

const projects = [
  {
    id: 'velvet-wish',
    name: 'Velvet',
    category: 'web',
    type: 'Web App / Membership Platform',
    url: 'https://velvet-wish.lovable.app',
    description: 'A private, members-only social platform with a refined, discreet experience. It features account onboarding, a curated member directory, subscription-based access, and gated private conversations — designed with a premium, invitation-style feel.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://velvet-wish.lovable.app'
  },
  {
    id: 'uniben-health-hub',
    name: 'UNIBEN MedRecords',
    category: 'web',
    type: 'Web App / Health Records',
    url: 'https://uniben-health-hub.vercel.app',
    description: 'A secure web platform that digitizes student medical records for the UNIBEN Health Centre. It replaces paper folders with role-based access for staff and students, enabling fast record lookup and organized, confidential health data management.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Vercel'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://uniben-health-hub.vercel.app'
  },
  {
    id: 'early-alert-ai',
    name: 'Early Alert AI',
    category: 'web',
    type: 'Web App / AI Tool',
    url: 'https://early-alert-ai.vercel.app',
    description: 'An AI-powered early alert system designed to surface important signals and insights proactively. It helps users identify issues early through a clean dashboard experience, turning data into timely, actionable awareness.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'AI Integration', 'Vercel'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fearly-alert-ai.vercel.app?w=1280'
  },
  {
    id: 'forever-yours-com',
    name: 'Forever Starts Here',
    category: 'web',
    type: 'Web App / Experience',
    url: 'https://forever-yours-com.lovable.app',
    description: 'A beautifully crafted digital proposal experience. Users can write a heartfelt vow, choose a ring, generate a keepsake certificate, and send a private animated proposal link — creating a memorable, shareable moment.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://forever-yours-com.lovable.app/assets/hero-main-QhQGGRh9.jpg'
  },
  {
    id: 'voltryde',
    name: 'Voltryde',
    category: 'web',
    type: 'Web App / Mobility',
    url: 'https://voltryde.vercel.app',
    description: 'A modern ride and mobility platform concept built for smooth booking and movement. It focuses on a clean user flow for connecting riders and transport services with a fast, responsive interface.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Vercel'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://voltryde.vercel.app'
  },
  {
    id: 'disturbing-africa-radio',
    name: 'Disturbing Africa Radio',
    category: 'web',
    type: 'Web App / Media',
    url: 'https://disturbing-africa-radio.vercel.app',
    description: 'An online radio and media platform showcasing African discourse and culture. Built to deliver a bold listening experience with a modern interface for streaming, discovery, and audience engagement.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Cloudflare'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://disturbing-africa-radio.vercel.app'
  },
  {
    id: 'enekole-portfolio',
    name: 'Enekole Portfolio',
    category: 'landing',
    type: 'Landing Page / Portfolio',
    url: 'https://enekole-portfolio.netlify.app',
    description: 'A professional personal portfolio website built to present an executive assistant\'s profile, experience, and skills with clarity and credibility. Clean layout, strong hierarchy, and a polished brand feel.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    ai: ['OpenCode', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://enekole-portfolio.netlify.app'
  },
  {
    id: '0dd1out',
    name: 'ODD1OUT',
    category: 'landing',
    type: 'Landing Page / Brand',
    url: 'https://0dd1out.netlify.app',
    description: 'A bold, minimalist brand site for a streetwear identity, including a product showcase and a working pre-order flow. Customers browse pieces, review pricing, and submit pre-orders through a simple form — wrapped in striking visuals and a memorable brand feel.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'assets/apps/brand-website/1.jpg'
  },
  {
    id: 'nora-studioai',
    name: 'Nora AI Studio',
    category: 'web',
    type: 'Web App / AI Creative Tool',
    url: 'https://nora-studioai.lovable.app',
    description: 'A script-to-animation studio that helps creators turn scripts into storyboards and animated scenes. It supports multiple animation styles, project management, and an AI-powered creative workflow.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'AI Integration', 'Supabase'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://nora-studioai.lovable.app'
  },
  {
    id: 'tech-trybe',
    name: 'Tech Mafia (Community)',
    category: 'web',
    type: 'Web App / Community',
    url: 'https://tech-trybe.lovable.app',
    description: 'An accountability community platform for tech enthusiasts. Users can track progress, build streaks, earn badges, and stay consistent with their learning and building goals in a motivating environment.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://tech-trybe.lovable.app'
  },
  {
    id: 'padi-bot',
    name: 'PadiBot',
    category: 'web',
    type: 'Web App / EdTech AI',
    url: 'https://padi-bot.lovable.app',
    description: 'An AI study companion built for Nigerian students. PadiBot helps with explanations, note summarization, quizzes, flashcards, and exam prep (including JAMB/UTME) through a friendly, accessible interface.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'AI Integration', 'Supabase'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://padi-bot.lovable.app'
  },
  {
    id: 'wish-naija',
    name: 'WishNaija',
    category: 'web',
    type: 'Web App / Social Good',
    url: 'https://wish-naija.lovable.app',
    description: 'A community platform where people can share wishes and receive support. It connects kind hearts with real needs through a simple, safe flow for posting wishes, offering help, and celebrating fulfilled stories.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://wish-naija.lovable.app'
  },
  {
    id: 'gucci-models',
    name: 'Gucci — Faces of the Season',
    category: 'landing',
    type: 'Landing Page / Fashion',
    url: 'https://gucci-models.lovable.app',
    description: 'A luxury fashion showcase presenting featured models for a seasonal campaign. The site delivers an editorial, high-end visual experience with model profiles, gallery views, and elegant brand storytelling.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://gucci-models.lovable.app'
  },
  {
    id: 'cloud-trade',
    name: 'CloudTrade',
    category: 'web',
    type: 'Web App / Fintech',
    url: 'https://cloud-trade.lovable.app',
    description: 'A forex and crypto trading platform interface featuring market overviews, trading highlights, and account onboarding. Designed to communicate trust, speed, and clarity for modern online trading.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://cloud-trade.lovable.app'
  },
  {
    id: 'jennema',
    name: 'Jennema Nigeria Limited',
    category: 'landing',
    type: 'Landing Page / Corporate',
    url: 'https://jennema.lovable.app',
    description: 'A corporate website for a premium protocol services company. It clearly presents services, values, and contact channels with a trustworthy, professional layout tailored for high-profile clients and organizations.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://jennema.lovable.app'
  },
  {
    id: 'la-jungla',
    name: 'La Jungla Pet Shop',
    category: 'landing',
    type: 'Landing Page / Business',
    url: 'https://la-jungla.lovable.app',
    description: 'A vibrant business website for an exotic pet shop in Miami. It showcases available animals, store highlights, reviews, and contact details to drive in-store visits and customer inquiries.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://la-jungla.lovable.app'
  },
  {
    id: 'fast-track-shipments',
    name: 'Fast Track Shipments',
    category: 'web',
    type: 'Web App / Logistics',
    url: 'https://fast-track-shipments.lovable.app',
    description: 'A package tracking and logistics web app that provides shipment visibility and a clear tracking flow. Built to make delivery status easy to follow with a clean, trust-focused interface.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://fast-track-shipments.lovable.app'
  },
  {
    id: 'eneh-bot',
    name: 'Eneh Bot',
    category: 'chatbot',
    type: 'Chatbot / Telegram Bot',
    url: 'https://t.me/Eneh_bot',
    description: 'A Telegram chatbot built to automate conversations and assist users directly inside Telegram. It handles quick user interactions and provides helpful automated responses in a simple, accessible chat experience.',
    stack: ['Telegram Bot API', 'Python', 'Automation', 'Chatbot'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Ft.me%2Fs%2FEneh_bot?w=1200'
  },
  {
    id: 'techmafia',
    name: 'Tech Mafias (Agency)',
    category: 'landing',
    type: 'Landing Page / Agency',
    url: 'https://techmafia.lovable.app',
    description: 'A digital agency website offering web, mobile, and product development services. It highlights services, portfolio, and a strong call-to-action to convert visitors into leads.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    ai: ['Lovable', 'ChatGPT'],
    screenshot: 'https://image.thum.io/get/width/1200/crop/900/noanimate/https://techmafia.lovable.app'
  }
];

// ---------- MOBILE APPS ----------
// Add your Flutter apps here. Each entry can include:
// id, name, tagline, platform, description, features, stack,
// screenshots (array of image paths/URLs), cover, playStore, appStore, github.
const mobileApps = [
  {
    id: 'tech-mafia-app',
    name: 'Tech Mafia',
    tagline: 'Mobile App / Community',
    platform: 'Flutter',
    description: 'An accountability app for tech learners and builders. Members sign in, submit a daily log of what they accomplished, earn points, and keep a streak — staying consistent through a leaderboard, roadmap, and community chat.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/accountability/2.png',
    screenshots: [
      'assets/apps/accountability/2.png',
      'assets/apps/accountability/3.png',
      'assets/apps/accountability/1.png'
    ]
  },
  {
    id: 'automated-attendance-app',
    name: 'Automated Attendance',
    tagline: 'Mobile App / Education',
    platform: 'Flutter',
    description: 'A lecture attendance app for students and admins. Students sign in with their matric number and register their department, faculty, and level, while admins track weekly course attendance from a clean dashboard.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/attendance/3.jpg',
    screenshots: [
      'assets/apps/attendance/3.jpg',
      'assets/apps/attendance/2.jpg',
      'assets/apps/attendance/1.jpg'
    ]
  },
  {
    id: 'brain-rush-app',
    name: 'Brain Rush',
    tagline: 'Mobile Game / Brain Training',
    platform: 'Flutter',
    description: 'A fast-paced brain-training game that challenges how quickly you think. Players pick a category — from Medicine and Engineering to Fashion and Music — and race through quick-fire rounds in a playful, high-energy interface.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/brain-rush/2.jpg',
    screenshots: [
      'assets/apps/brain-rush/2.jpg',
      'assets/apps/brain-rush/3.jpg',
      'assets/apps/brain-rush/1.jpg'
    ]
  },
  {
    id: 'chat-app',
    name: 'Chat App',
    tagline: 'Mobile App / Social',
    platform: 'Flutter',
    description: 'A real-time messaging app with account creation, profile images, secure sign-in, and private conversations. Built for fast, friendly messaging through a clean, mobile-first interface.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/chat-app/1.jpg',
    screenshots: [
      'assets/apps/chat-app/1.jpg',
      'assets/apps/chat-app/2.jpg',
      'assets/apps/chat-app/3.jpg'
    ]
  },
  {
    id: 'ecommerce-app',
    name: 'Shop App',
    tagline: 'Mobile App / E-Commerce',
    platform: 'Flutter',
    fit: 'contain',
    description: 'A mobile shopping experience with category browsing, a top-selling section, product discovery, and a smooth path to checkout. Designed to make online shopping feel effortless.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/ecommerce-app/1.jpg',
    screenshots: [
      'assets/apps/ecommerce-app/1.jpg'
    ]
  },
  {
    id: 'expense-tracker-app',
    name: 'My Expense Tracker',
    tagline: 'Mobile App / Finance',
    platform: 'Flutter',
    description: 'A personal finance app for logging income and expenses, tracking your balance, and understanding spending over time. Add entries with a title, amount, and date through a simple, friendly interface.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/expense-tracker/2.jpg',
    screenshots: [
      'assets/apps/expense-tracker/2.jpg',
      'assets/apps/expense-tracker/3.jpg',
      'assets/apps/expense-tracker/1.jpg'
    ]
  },
  {
    id: 'meals-app',
    name: 'Cooking Up!',
    tagline: 'Mobile App / Lifestyle',
    platform: 'Flutter',
    description: 'A recipe discovery app with meals, filters, and favourites. Users can search by dietary needs like gluten-free, vegan, vegetarian, and lactose-free, then follow clear ingredients and step-by-step cooking instructions.',
    stack: ['Flutter', 'Dart', 'Codex'],
    cover: 'assets/apps/meals-app/1.jpg',
    screenshots: [
      'assets/apps/meals-app/1.jpg',
      'assets/apps/meals-app/3.jpg',
      'assets/apps/meals-app/2.jpg'
    ]
  }
];

const MOBILE_STACK = ['Flutter', 'Dart', 'Codex'];

mobileApps.forEach((app) => {
  const stack = (app.stack && app.stack.length) ? app.stack : MOBILE_STACK;
  const ai = (app.ai && app.ai.length) ? app.ai : ['Codex'];
  const shots = app.screenshots || [];
  const link = app.playStore || app.appStore || app.url || '';
  projects.push({
    id: app.id || ('mobile-app-' + projects.length),
    name: app.name,
    category: 'mobile',
    type: 'Mobile App / ' + (app.platform || 'Flutter'),
    url: link,
    description: app.description,
    stack,
    ai,
    screenshot: app.cover || shots[0] || '',
    mobile: true,
    storeLabel: app.storeLabel || '',
    screenshots: shots
  });
});

// ---------- DOM ----------
const grid = document.getElementById('projectsGrid');
const appsGrid = document.getElementById('appsGrid');
const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
const modal = document.getElementById('projectModal');
const modalPanel = document.querySelector('.modal-panel');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalCategory = document.getElementById('modalCategory');
const modalStack = document.getElementById('modalStack');
const modalAi = document.getElementById('modalAi');
const modalVisit = document.getElementById('modalVisit');
const modalVisitText = document.getElementById('modalVisitText');
const modalExternal = document.getElementById('modalExternal');
const modalUrl = document.getElementById('modalUrl');
const modalIframe = document.getElementById('modalIframe');
const modalScreenshot = document.getElementById('modalScreenshot');
const iframeLoader = document.getElementById('iframeLoader');
const previewControls = document.getElementById('previewControls');
const previewLabel = document.getElementById('previewLabel');
const previewNote = document.getElementById('previewNote');
const shotStrip = document.getElementById('shotStrip');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
const pdots = Array.from(document.querySelectorAll('.pdot'));
const slides = [document.getElementById('slideLive'), document.getElementById('slideShot')];

let currentFilter = 'all';
let currentSlide = 0;
let currentProjectIndex = 0;
let lastFocus = null;

// ---------- RENDER PROJECTS ----------
function renderProjects(filter = 'all') {
  const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);
  if (!list.length) {
    grid.innerHTML = '<p class="projects-empty mono">No projects in this category yet.</p>';
    return;
  }
  grid.innerHTML = list.map((p) => {
    const realIndex = projects.indexOf(p);
    return `
    <article class="project-card" data-index="${realIndex}" tabindex="0" role="button" aria-label="Open ${escapeHtml(p.name)} details">
      <div class="project-thumb">
        <img src="${p.screenshot}" alt="Screenshot of ${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg,#2a2438,#17151c)';">
        <div class="thumb-overlay">
          <span class="thumb-badge">${escapeHtml(p.type.split('/')[0].trim())}</span>
          <span class="thumb-view" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </span>
        </div>
      </div>
      <div class="project-body">
        <p class="project-type">${escapeHtml(p.type)}</p>
        <h3 class="project-name">${escapeHtml(p.name)}</h3>
        <p class="project-desc">${escapeHtml(p.description)}</p>
        <div class="project-stack">
          ${p.stack.slice(0,4).map(s => `<span>${escapeHtml(s)}</span>`).join('')}
          ${p.stack.length > 4 ? `<span>+${p.stack.length - 4}</span>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => openProject(Number(card.dataset.index)));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(Number(card.dataset.index)); }
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function initials(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function renderShotStrip(p) {
  const shots = (p.mobile && p.screenshots && p.screenshots.length) ? p.screenshots : [];
  const unique = shots.filter((s, i, arr) => arr.indexOf(s) === i);
  shotStrip.innerHTML = '';
  shotStrip.classList.toggle('show', unique.length > 1);

  unique.forEach((src, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shot-thumb' + (i === 0 ? ' active' : '');
    btn.setAttribute('aria-label', `Screenshot ${i + 1} of ${unique.length}`);

    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    btn.appendChild(img);

    btn.addEventListener('click', () => {
      modalScreenshot.src = src;
      modalScreenshot.style.display = '';
      shotStrip.querySelectorAll('.shot-thumb').forEach((b, j) => b.classList.toggle('active', j === i));
    });

    shotStrip.appendChild(btn);
  });
}

// ---------- RENDER MOBILE APPS ----------
function renderMobileApps() {
  if (!appsGrid) return;

  if (!mobileApps.length) {
    appsGrid.innerHTML = '<div class="apps-empty card"><span class="apps-empty-icon">&#9670;</span><p class="mono">No mobile apps added yet. Add them to the <span class="accent">mobileApps</span> array in script.js.</p></div>';
    return;
  }

  appsGrid.innerHTML = mobileApps.map((app) => {
    const idx = projects.findIndex(p => p.id === (app.id || ''));
    const stack = (app.stack && app.stack.length) ? app.stack : MOBILE_STACK;
    const shots = app.screenshots || [];
    const cover = app.cover || shots[0] || '';
    const links = [
      app.playStore ? `<a class="app-link" href="${escapeHtml(app.playStore)}" target="_blank" rel="noopener noreferrer">Google Play</a>` : '',
      app.appStore ? `<a class="app-link" href="${escapeHtml(app.appStore)}" target="_blank" rel="noopener noreferrer">App Store</a>` : '',
      app.github ? `<a class="app-link" href="${escapeHtml(app.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''
    ].join('');

    return `
    <article class="app-card card" data-index="${idx}" tabindex="0" role="button" aria-label="Open ${escapeHtml(app.name)} details">
      <div class="app-visual">
        <div class="app-halo" aria-hidden="true"></div>
        <div class="phone-frame">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-screen${app.fit === 'contain' ? ' contain' : ''}">
            ${cover ? `<img src="${escapeHtml(cover)}" alt="Preview of ${escapeHtml(app.name)}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : ''}
            <span class="phone-initials"${cover ? ' style="display:none"' : ''}>${escapeHtml(initials(app.name))}</span>
          </div>
        </div>
        <span class="app-platform mono">${escapeHtml(app.platform || 'Flutter')}</span>
      </div>
      <div class="app-body">
        <p class="project-type">${escapeHtml(app.tagline || 'Mobile App')}</p>
        <h3 class="project-name">${escapeHtml(app.name)}</h3>
        <p class="project-desc">${escapeHtml(app.description)}</p>
        <div class="tags">
          ${stack.map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
        </div>
        ${links ? `<div class="app-links">${links}</div>` : ''}
      </div>
    </article>`;
  }).join('');

  appsGrid.querySelectorAll('.app-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openProject(Number(card.dataset.index));
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(Number(card.dataset.index)); }
    });
  });
}

// ---------- FILTER ----------
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProjects(currentFilter);
  });
});

// ---------- MODAL / PREVIEW ----------
function openProject(index) {
  currentProjectIndex = index;
  const p = projects[index];
  lastFocus = document.activeElement;

  const isMobile = !!p.mobile || p.category === 'mobile';
  const hasLink = /^https?:\/\//i.test(p.url || '');
  const shot = p.screenshot || '';

  modalPanel.classList.toggle('mobile-mode', isMobile);
  previewControls.classList.toggle('single-slide', isMobile);

  modalTitle.textContent = p.name;
  modalDesc.textContent = p.description;
  modalCategory.textContent = p.type;
  modalUrl.textContent = isMobile ? (p.storeLabel || 'mobile app') : (p.url || '').replace(/^https?:\/\//, '');
  modalVisit.href = hasLink ? p.url : '#';
  modalExternal.href = hasLink ? p.url : '#';
  modalVisit.style.display = hasLink ? '' : 'none';
  modalExternal.style.display = hasLink ? '' : 'none';
  if (modalVisitText) modalVisitText.textContent = isMobile ? (p.storeLabel || 'Get the app') : 'Visit live site';

  modalStack.innerHTML = p.stack.map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('');
  modalAi.innerHTML = p.ai.map(s => `<span class="tag tag-ai">${escapeHtml(s)}</span>`).join('');

  // screenshot
  modalScreenshot.src = shot;
  modalScreenshot.alt = `Preview of ${p.name}`;
  modalScreenshot.style.display = shot ? '' : 'none';
  modalScreenshot.onclick = null;
  renderShotStrip(p);

  clearTimeout(window.__previewTimer);

  if (isMobile) {
    modalIframe.src = 'about:blank';
    iframeLoader.innerHTML = '<div class="spinner"></div><p class="mono">loading preview...</p>';
    iframeLoader.classList.add('hidden');
    previewNote.textContent = 'Preview of the shipped Flutter app.';
    setSlide(1);
  } else {
    previewNote.textContent = "Some sites block embedding — use the open button if the live preview doesn't load.";
    // iframe (live preview) - t.me blocks embeds, handle gracefully
    iframeLoader.classList.remove('hidden');
    if (p.url.includes('t.me/')) {
      modalIframe.src = 'about:blank';
      iframeLoader.innerHTML = '<div style="text-align:center;padding:24px"><div style="width:72px;height:72px;border-radius:22px;background:rgba(124,58,237,.18);border:1px solid rgba(167,139,250,.35);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:28px;">&#9992;</div><p class="mono" style="margin-bottom:6px;color:var(--ink);font-size:.9rem">Telegram Bot</p><p class="mono" style="margin-bottom:16px;">Preview opens in Telegram.</p><a class="btn btn-primary btn-small" href="'+p.url+'" target="_blank" rel="noopener noreferrer">Open @Eneh_bot</a></div>';
    } else {
      iframeLoader.innerHTML = '<div class="spinner"></div><p class="mono">loading live preview...</p>';
      modalIframe.src = p.url;
      // fallback: some sites block embedding or are slow/unreachable
      window.__previewTimer = setTimeout(() => {
        if (!iframeLoader.classList.contains('hidden')) {
          iframeLoader.innerHTML = '<p class="mono" style="text-align:center;max-width:320px;line-height:1.8">Live embed unavailable.<br><span style="color:var(--ink-dim)">Switching to screenshot preview.</span></p><p style="margin-top:12px"><a class="btn btn-ghost btn-small" href="'+p.url+'" target="_blank" rel="noopener noreferrer">Open live site</a></p>';
          // auto-show screenshot slide as fallback
          setSlide(1);
          setTimeout(() => { iframeLoader.classList.add('hidden'); }, 1200);
        }
      }, 4500);
    }
    setSlide(0);
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  clearTimeout(window.__previewTimer);
  // stop iframe from running
  modalIframe.src = 'about:blank';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

modalIframe.addEventListener('load', () => {
  // hide loader when iframe loads (or errors to about:blank)
  if (modalIframe.src && modalIframe.src !== 'about:blank') {
    clearTimeout(window.__previewTimer);
    iframeLoader.classList.add('hidden');
  }
});

function setSlide(n) {
  if (previewControls.classList.contains('single-slide') && n === 0) return;
  currentSlide = n;
  slides.forEach((s, i) => s.classList.toggle('active', i === n));
  pdots.forEach((d, i) => d.classList.toggle('active', i === n));
  previewLabel.textContent = n === 0 ? 'live preview' : 'screenshot preview';
}

prevSlideBtn.addEventListener('click', () => setSlide(currentSlide === 0 ? 1 : 0));
nextSlideBtn.addEventListener('click', () => setSlide(currentSlide === 0 ? 1 : 0));
pdots.forEach((d, i) => d.addEventListener('click', () => setSlide(i)));

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') setSlide(0);
  if (e.key === 'ArrowRight') setSlide(1);
});

// ---------- NAV ----------
const header = document.getElementById('site-header');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!navLinks.classList.contains('open')) return;
  if (header.contains(e.target)) return;
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
});

// ---------- FOOTER YEAR ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- INIT ----------
renderProjects();
renderMobileApps();


// ---------- GRAFFITI BACKGROUND ----------
function renderGraffiti() {
  const el = document.getElementById('codeGraffiti');
  if (!el) return;
  const snippets = [
    '<div>', '</>', '{ }', 'const', '=>', 'async', 'await', 'npm i', 'git push',
    'console.log()', 'return;', 'import', 'export', 'AI.prompt()', 'useState()',
    'fn()', '&&', '||', '===', '!==', '[]', '()', '/**/', '#!/bin', 'px', 'rem',
    'fetch()', 'JSON', 'map()', 'true', 'false', 'null', '0xFF', '::', '/* */',
    '<AI/>', 'build()', 'deploy', 'sudo', '0101', 'while()', 'class', 'def()'
  ];
  const colors = [
    'rgba(167,139,250,VAR)', 'rgba(139,92,246,VAR)', 'rgba(110,231,183,VAR)',
    'rgba(196,181,253,VAR)', 'rgba(94,234,212,VAR)'
  ];
  const count = 60;
  let html = '';
  for (let i = 0; i < count; i++) {
    const text = snippets[Math.floor(Math.random() * snippets.length)];
    const x = (Math.random() * 100).toFixed(2);
    const y = (Math.random() * 100).toFixed(2);
    const rot = (Math.random() * 70 - 35).toFixed(1);
    const size = (0.62 + Math.random() * 0.9).toFixed(2);
    const alpha = (0.06 + Math.random() * 0.14).toFixed(2);
    const color = colors[Math.floor(Math.random() * colors.length)].replace('VAR', alpha);
    html += '<span class="graffiti" style="left:' + x + '%;top:' + y + '%;transform:rotate(' + rot + 'deg);font-size:' + size + 'rem;color:' + color + '">' + escapeHtml(text) + '</span>';
  }
  el.innerHTML = html;
}
renderGraffiti();
