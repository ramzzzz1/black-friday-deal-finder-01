// One honest chart: the median verified discount per category, drawn as an
// inline SVG bar chart from the verified deals only. Categories with no
// verified deal are left out. Bars start at zero; every bar carries its value
// as a direct label, and the same numbers appear in the table below it, so the
// chart can be checked without trusting the picture.

import { discountOf } from './views.js';

export function medianDiscountByCategory(deals) {
  const byCat = {};
  for (const d of deals) {
    const off = discountOf(d);
    if (off === null) continue;
    (byCat[d.category] ??= []).push(off);
  }
  return Object.entries(byCat)
    .map(([cat, offs]) => {
      const sorted = offs.slice().sort((a, b) => a - b);
      return { cat, n: offs.length, median: sorted[Math.floor(sorted.length / 2)] };
    })
    .sort((a, b) => b.median - a.median);
}

export function chartHTML(deals) {
  const rows = medianDiscountByCategory(deals);
  if (rows.length === 0) return '<p>No verified discounts to chart yet.</p>';
  const max = Math.max(...rows.map((r) => r.median), 10);
  const barH = 26;
  const gap = 10;
  const labelW = 110;
  const width = 640;
  const height = rows.length * (barH + gap) + 8;
  const bars = rows.map((r, i) => {
    const y = 8 + i * (barH + gap);
    const w = Math.max(4, ((width - labelW - 64) * r.median) / max);
    return `<g>
      <text x="0" y="${y + 18}" class="chart-label">${r.cat}</text>
      <rect x="${labelW}" y="${y}" width="${w}" height="${barH}" rx="3" class="chart-bar"/>
      <text x="${labelW + w + 8}" y="${y + 18}" class="chart-value">${r.median}% · n=${r.n}</text>
    </g>`;
  }).join('');
  const table = rows.map((r) => `<tr><td>${r.cat}</td><td>${r.median}%</td><td>${r.n} verified deal${r.n === 1 ? '' : 's'}</td></tr>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Median verified discount by category" class="chart-svg">${bars}</svg>
  <table class="chart-table"><caption>Median verified discount by category</caption>
  <thead><tr><th>Category</th><th>Median discount</th><th>Deals counted</th></tr></thead>
  <tbody>${table}</tbody></table>`;
}
