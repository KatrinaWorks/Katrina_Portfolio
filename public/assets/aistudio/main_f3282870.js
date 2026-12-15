import './styles.css';
import { projects } from './projects.js';

const categoryLabels = [
  ['all', 'All Systems'],
  ['data-cleaning', 'Data Cleaning & Validation'],
  ['dashboards', 'Dashboards & Reporting'],
  ['workflow-trackers', 'Workflow Trackers'],
  ['billing', 'Billing & Finance'],
  ['records', 'Records & Documentation']
];

const categoryTools = {
  'data-cleaning': ['Data validation', 'Records cleanup', 'Spreadsheet QA'],
  dashboards: ['Google Sheets', 'Reporting dashboard', 'Operational review'],
  'workflow-trackers': ['Workflow tracker', 'Task status', 'Team coordination'],
  billing: ['Billing tracker', 'Reconciliation', 'Finance records'],
  records: ['Records management', 'Documentation', 'Vendor matrix']
};

const categoryToPreview = {
  dashboards: ['Report Tab', 'Summary View', 'Review Status', 'Notes'],
  billing: ['Invoice Item', 'Billing Stage', 'Review Status', 'Notes'],
  'workflow-trackers': ['Task / Person', 'Workflow Stage', 'Review Status', 'Notes'],
  records: ['Record Item', 'Documentation Stage', 'Review Status', 'Notes'],
  'data-cleaning': ['Data Field', 'Validation Stage', 'Review Status', 'Notes']
};

const tabs = document.querySelector('#portfolioTabs');
const list = document.querySelector('#projectList');
const searchInput = document.querySelector('#projectSearch');
let activeFilter = 'all';
let searchTerm = '';

function projectMatchesSearch(project) {
  const normalizedTerm = searchTerm.trim().toLowerCase();
  if (!normalizedTerm) return true;

  const categoryName = (categoryLabels.find(([key]) => key === project.category)?.[1] || '').toLowerCase();
  const haystack = [
    project.id,
    project.title,
    project.client,
    project.label,
    project.category,
    categoryName
  ].join(' ').toLowerCase();

  return haystack.includes(normalizedTerm);
}

function renderTabs() {
  const searchMatchedProjects = projects.filter(projectMatchesSearch);

  tabs.innerHTML = categoryLabels.map(([key, label]) => {
    const count = key === 'all'
      ? searchMatchedProjects.length
      : searchMatchedProjects.filter(p => p.category === key).length;

    return `<button class="portfolio-tab ${key === activeFilter ? 'active' : ''}" data-filter="${key}" type="button"><span>${label}</span><em>${count}</em></button>`;
  }).join('');
}

function renderProjects() {
  const filtered = projects.filter(project => {
    const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
    return matchesCategory && projectMatchesSearch(project);
  });

  if (!filtered.length) {
    list.innerHTML = '<div class="empty-state">No matching projects found. Try another category or search term.</div>';
    return;
  }

  list.innerHTML = `
    <div class="proj-list-header" aria-hidden="true">
      <span>#</span><span>Project / System</span><span>Client</span><span>Category</span><span>Action</span>
    </div>
    ${filtered.map(project => `
      <button class="proj-list-row" type="button" data-id="${project.id}">
        <span class="proj-list-num">${project.id}</span>
        <span class="proj-list-title">${project.title}</span>
        <span class="proj-list-client">${project.client}</span>
        <span class="proj-list-cat">${project.label}</span>
        <span class="proj-list-action">See details <span>›</span></span>
      </button>
    `).join('')}
  `;
}

function initPortfolio() {
  renderTabs();
  renderProjects();
  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('.portfolio-tab');
    if (!button) return;
    activeFilter = button.dataset.filter;
    renderTabs();
    renderProjects();
  });
  list.addEventListener('click', (event) => {
    const row = event.target.closest('.proj-list-row');
    if (!row) return;
    const project = projects.find(p => p.id === row.dataset.id);
    if (project) openViewer(project);
  });

  searchInput?.addEventListener('input', (event) => {
    searchTerm = event.target.value;
    renderTabs();
    renderProjects();
  });
}

const overlay = document.querySelector('#projectViewer');
const closeButton = document.querySelector('#viewerClose');
const frame = document.querySelector('#viewerFrame');

function embedUrl(project) {
  if (!project.sheetId) return '';
  return `https://docs.google.com/spreadsheets/d/${project.sheetId}/preview?rm=minimal`;
}

function openViewer(project) {
  document.querySelector('#viewerCategory').textContent = project.label + ' System';
  document.querySelector('#viewerTitle').textContent = project.title;
  document.querySelector('#viewerClient').textContent = project.client;
  document.querySelector('#viewerToolbar').innerHTML = [project.label, ...(categoryTools[project.category] || ['Spreadsheet system', 'Operational support'])]
    .map(item => `<span>${item}</span>`).join('');
  frame.src = embedUrl(project);
  document.querySelector('#viewerFallback').innerHTML = buildFallback(project);
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeViewer() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  frame.src = 'about:blank';
  document.body.style.overflow = '';
}

function buildFallback(project) {
  const headers = categoryToPreview[project.category] || ['Workspace Item', 'System Area', 'Review Status', 'Notes'];
  const rows = [
    [project.title, project.label, 'Preview Ready', 'Viewable inside portfolio'],
    [project.client, 'Client / Context', 'Organized', 'Preserved from original project list'],
    ['Spreadsheet Structure', 'Rows and columns', 'Active', 'Embedded preview above'],
    ['Project Viewer', 'Internal portfolio modal', 'Complete', 'Spreadsheet preview available']
  ];
  return `
    <div class="fallback-toolbar"><span class="fallback-tab">Structured Project Summary</span></div>
    <div class="fallback-grid">
      <div class="rownum"></div><div class="h">${headers[0]}</div><div class="h">${headers[1]}</div><div class="h">${headers[2]}</div><div class="h">${headers[3]}</div>
      ${rows.map((row, index) => `<div class="rownum">${index + 1}</div><div>${row[0]}</div><div class="muted">${row[1]}</div><div class="ok">${row[2]}</div><div class="muted">${row[3]}</div>`).join('')}
    </div>`;
}

function initMobileMenu() {
  const ham = document.querySelector('#ham');
  const menu = document.querySelector('#mobileMenu');
  const setMenuState = (isOpen) => {
    menu?.classList.toggle('open', isOpen);
    ham?.classList.toggle('open', isOpen);
    ham?.setAttribute('aria-expanded', String(isOpen));
    ham?.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  };

  ham?.addEventListener('click', () => {
    const isOpen = !menu?.classList.contains('open');
    setMenuState(isOpen);
  });

  menu?.addEventListener('click', event => {
    if (event.target.matches('a')) setMenuState(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 680) setMenuState(false);
  });
}

function initReveal() {
  document.documentElement.classList.add('js-enabled');

  const autoRevealSelectors = [
    '.section',
    '.svc-card',
    '.tool-card',
    '.why-card',
    '.testi-card',
    '.about-card',
    '.about-text',
    '.about-profile',
    '.portfolio-tabs',
    '.proj-list',
    '.proj-list-row',
    '.contact-card',
    '.contact-icon-link'
  ];

  document.querySelectorAll(autoRevealSelectors.join(',')).forEach((item, index) => {
    item.classList.add('pop-reveal');
    if (!item.classList.contains('section')) {
      item.classList.add(`pop-delay-${(index % 5) + 1}`);
    }
  });

  const items = document.querySelectorAll('.scroll-reveal, .pop-reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  items.forEach(item => observer.observe(item));
}


function initActiveNavigation() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link[href^="#"]'));
  const sectionIds = navLinks
    .map(link => link.getAttribute('href'))
    .filter(Boolean)
    .map(href => href.slice(1));
  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible?.target?.id) {
      setActive(visible.target.id);
    }
  }, {
    threshold: [0.18, 0.35, 0.55],
    rootMargin: '-28% 0px -52% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

function initBackToTop() {
  const button = document.querySelector('#backToTop');
  if (!button) return;

  const toggleButton = () => {
    button.classList.toggle('show', window.scrollY > 520);
  };

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  toggleButton();
  window.addEventListener('scroll', toggleButton, { passive: true });
}

closeButton.addEventListener('click', closeViewer);
overlay.addEventListener('click', event => {
  if (event.target === overlay) closeViewer();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && overlay.classList.contains('open')) closeViewer();
});

initMobileMenu();
initPortfolio();
initReveal();
initActiveNavigation();
initBackToTop();
