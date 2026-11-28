// Filtering and sorting for the deal board. Everything runs on the real data
// in data.js; a filter that matches nothing says so instead of showing an
// empty grid.

import { discountOf } from './views.js';

export function applyFilters(deals, { q, store, cat, minoff, sort }) {
  const query = q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (store && d.store !== store) return false;
    if (cat && d.category !== cat) return false;
    if (query && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(query)) return false;
    const off = discountOf(d);
    if (minoff === 'verified' && !d.verified) return false;
    if (minoff !== 'verified' && minoff !== '0') {
      if (off === null || off < Number(minoff)) return false;
    }
    return true;
  });
  const by = {
    off: (a, b) => (discountOf(b) ?? -1) - (discountOf(a) ?? -1) || a.price - b.price,
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    az: (a, b) => a.title.localeCompare(b.title),
  }[sort] || ((a, b) => 0);
  return [...shown].sort(by);
}

export function counts(deals) {
  const categories = {};
  const stores = {};
  for (const d of deals) {
    categories[d.category] = (categories[d.category] || 0) + 1;
    stores[d.store] = (stores[d.store] || 0) + 1;
  }
  return { categories, stores };
}

export function stats(deals) {
  const verified = deals.filter((d) => d.verified);
  const offs = verified.map((d) => discountOf(d)).filter((x) => x !== null);
  const biggest = verified.reduce((best, d) => (discountOf(d) > discountOf(best) ? d : best), verified[0]);
  const totalSaved = verified.reduce((sum, d) => sum + (d.was - d.price), 0);
  return {
    total: deals.length,
    verified: verified.length,
    stores: new Set(deals.map((d) => d.store)).size,
    categories: new Set(deals.map((d) => d.category)).size,
    biggestOff: biggest ? discountOf(biggest) : 0,
    biggestTitle: biggest ? biggest.title : '',
    medianOff: offs.length ? offs.slice().sort((a, b) => a - b)[Math.floor(offs.length / 2)] : 0,
    totalSaved,
  };
}
