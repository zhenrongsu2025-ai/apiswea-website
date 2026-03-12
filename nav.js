/* ═══════════════════════════════════════════════
   APISWEA — Shared Navigation
   Edit nav links here once; updates all pages.
   ═══════════════════════════════════════════════ */

const NAV_LINKS = [
  { label: 'Home',       href: 'index.html' },
  { label: 'Membership', href: 'membership.html' },
  {
    label: 'Events', href: '#',
    dropdown: [
      { label: 'International Conference', href: 'conference.html' },
      { label: 'Mentoring Program',        href: 'mentoring.html' },
      { label: 'Job Posts',               href: 'jobs.html' },
    ]
  },
  { label: 'Scholarships', href: 'scholarships.html' },
  { label: 'About Us',     href: 'about.html' },
];

const NAV_CTA = { label: 'Contact Us', href: 'about.html#contact' };

function buildNav(activePage) {
  const nav = document.getElementById('site-nav');
  if (!nav) return;

  const currentFile = activePage || location.pathname.split('/').pop() || 'index.html';

  let linksHtml = NAV_LINKS.map(link => {
    const isActive = currentFile === link.href ||
      (link.dropdown && link.dropdown.some(d => d.href === currentFile));

    if (link.dropdown) {
      const items = link.dropdown.map(d =>
        `<a href="${d.href}" class="dd-item${currentFile === d.href ? ' active' : ''}">${d.label}</a>`
      ).join('');
      return `
        <div class="nav-item has-dropdown${isActive ? ' active' : ''}">
          <a href="${link.href}" class="nav-link${isActive ? ' active' : ''}">${link.label} <span class="dd-arrow">▾</span></a>
          <div class="nav-dropdown">${items}</div>
        </div>`;
    }

    return `<a href="${link.href}" class="nav-link${isActive ? ' active' : ''}">${link.label}</a>`;
  }).join('');

  nav.innerHTML = `
    <a class="nav-logo" href="index.html"><span class="accent">API</span>SWEA<span class="tagline">Social Work Educators</span></a>
    <div class="nav-links" id="nav-links-inner">
      ${linksHtml}
      <a href="${NAV_CTA.href}" class="nav-cta">${NAV_CTA.label}</a>
    </div>
    <button class="nav-hamburger" id="nav-toggle" aria-label="Menu">☰</button>
  `;

  // hamburger
  document.getElementById('nav-toggle').addEventListener('click', () => {
    const nl = document.getElementById('nav-links-inner');
    nl.classList.toggle('open');
  });

  // dropdown hover + click
  nav.querySelectorAll('.has-dropdown').forEach(item => {
    item.addEventListener('mouseenter', () => item.classList.add('dd-open'));
    item.addEventListener('mouseleave', () => item.classList.remove('dd-open'));
    item.querySelector('.nav-link').addEventListener('click', e => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        item.classList.toggle('dd-open');
      }
    });
  });
}
