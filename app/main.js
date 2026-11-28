// The deal board: hash routes, live search and filters, and the ticker.
//
//   #/            the board, with search, filters, sort and the chart
//   #/deal/<id>   one deal, with its verification receipt and same-product comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CHECKED_AT } from './data.js';
import { listShell, rows, detail, missing } from './views.js';
import { applyFilters, counts, stats } from './filters.js';
import { chartHTML } from './chart.js';

const app = document.getElementById('app');
const usd = (n) => `$${Number(n).toLocaleString('en-US')}`;

function renderStats() {
  const s = stats(deals);
  const el = document.getElementById('stats');
  if (!el) return;
  el.innerHTML = `
    <div class="stat"><span class="stat-num">${s.total}</span><span class="stat-label">deals checked</span></div>
    <div class="stat"><span class="stat-num">${s.verified}</span><span class="stat-label">verified discounts</span></div>
    <div class="stat"><span class="stat-num">${s.stores}</span><span class="stat-label">stores</span></div>
    <div class="stat"><span class="stat-num">−${s.biggestOff}%</span><span class="stat-label">deepest verified cut</span></div>
    <div class="stat"><span class="stat-num">${usd(Math.round(s.totalSaved))}</span><span class="stat-label">saved across verified deals</span></div>
    <div class="stat"><span class="stat-num">${new Date(CHECKED_AT).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}</span><span class="stat-label">prices checked (UTC)</span></div>`;
}

function renderTicker() {
  const el = document.getElementById('ticker-items');
  if (!el) return;
  const hot = deals.filter((d) => d.signal === 'Lowest ever' || d.signal === 'Lowest of the year');
  el.textContent = hot.map((d) => `${d.title} — ${usd(d.price)} at ${d.store}`).join('  ·  ');
}

function state() {
  return {
    q: document.getElementById('q')?.value ?? '',
    store: document.getElementById('store')?.value ?? '',
    cat: document.querySelector('.chip.active')?.dataset.cat ?? '',
    minoff: document.getElementById('minoff')?.value ?? '0',
    sort: document.getElementById('sort')?.value ?? 'off',
  };
}

function renderGrid() {
  const grid = document.getElementById('grid');
  const line = document.getElementById('result-line');
  if (!grid) return;
  const shown = applyFilters(deals, state());
  grid.innerHTML = rows(shown);
  if (line) {
    line.textContent = `Showing ${shown.length} of ${deals.length} deals${shown.length !== deals.length ? ' — adjust the filters to see more' : ''}.`;
  }
}

function renderList() {
  const c = counts(deals);
  const categories = Object.keys(c.categories).sort();
  const stores = Object.keys(c.stores).sort();
  document.title = 'The Deal Gazette — Black Friday & Cyber Monday deals, checked';
  app.innerHTML = listShell({ categories, stores, counts: c });
  document.getElementById('count-all').textContent = deals.length;
  document.getElementById('chart').innerHTML = chartHTML(deals);
  renderStats();
  renderTicker();

  // A filtered view can be linked to: ?q=airpods&store=Amazon&minoff=verified&sort=off
  const params = new URLSearchParams(location.search);
  const q = document.getElementById('q');
  const store = document.getElementById('store');
  const minoff = document.getElementById('minoff');
  const sort = document.getElementById('sort');
  if (params.get('q')) q.value = params.get('q');
  if (params.get('store') && [...store.options].some((o) => o.value === params.get('store'))) store.value = params.get('store');
  if (params.get('minoff') && [...minoff.options].some((o) => o.value === params.get('minoff'))) minoff.value = params.get('minoff');
  if (params.get('sort') && [...sort.options].some((o) => o.value === params.get('sort'))) sort.value = params.get('sort');
  if (params.get('cat')) {
    document.querySelectorAll('.chip').forEach((el) => {
      const on = el.dataset.cat === params.get('cat');
      el.classList.toggle('active', on);
      el.setAttribute('aria-pressed', String(on));
    });
  }
  renderGrid();

  document.getElementById('q').addEventListener('input', renderGrid);
  document.getElementById('store').addEventListener('change', renderGrid);
  document.getElementById('minoff').addEventListener('change', renderGrid);
  document.getElementById('sort').addEventListener('change', renderGrid);
  document.getElementById('chips').addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach((el) => {
      el.classList.remove('active');
      el.setAttribute('aria-pressed', 'false');
    });
    chip.classList.add('active');
    chip.setAttribute('aria-pressed', 'true');
    renderGrid();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    if (found) {
      const same = deals.filter((d) => d.id !== found.id && d.title === found.title);
      document.title = `${found.title} | The Deal Gazette`;
      app.innerHTML = detail(found, same);
    } else {
      document.title = 'Not found | The Deal Gazette';
      app.innerHTML = missing();
    }
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
