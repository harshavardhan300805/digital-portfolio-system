/* ===================================================================
   PORTFOLIO STUDIO — shared logic
   All data lives in the browser's localStorage. No accounts,
   no server, no sign-in — everything is saved on this device.
=================================================================== */

const STORAGE_KEY = 'portfolioStudio.portfolios';

function getPortfolios() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Could not read saved portfolios', e);
    return [];
  }
}

function persistAll(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function generateId() {
  return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function savePortfolio(portfolio) {
  const list = getPortfolios();
  portfolio.id = generateId();
  portfolio.createdAt = new Date().toISOString();
  list.unshift(portfolio);
  persistAll(list);
  return portfolio.id;
}

function updatePortfolio(id, updates) {
  const list = getPortfolios();
  const idx = list.findIndex(p => p.id === id);
  if (idx === -1) return false;
  list[idx] = { ...list[idx], ...updates };
  persistAll(list);
  return true;
}

function deletePortfolio(id) {
  const list = getPortfolios().filter(p => p.id !== id);
  persistAll(list);
}

function getPortfolioById(id) {
  return getPortfolios().find(p => p.id === id) || null;
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

function plateNumber(n) {
  return 'Plate No. ' + String(n).padStart(2, '0');
}

/* ---- toast ---- */
function showToast(message) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---- scroll reveal ---- */
function initRevealObserver() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
}

document.addEventListener('DOMContentLoaded', initRevealObserver);
