// HTML for the deal cards and the deal detail page. Every value is escaped
// before it goes into the page. A verified card shows the struck-through usual
// price and the computed discount; an on-sale card shows the sale price alone
// and says plainly that its discount was not verified.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export function discountOf(d) {
  return d.verified && d.was ? percentOff(d) : null;
}

function badge(d) {
  return d.verified
    ? '<span class="badge verified">✓ Verified discount</span>'
    : '<span class="badge onsale">On sale — discount not verified</span>';
}

function signalChip(d) {
  const cls = d.signal === 'Lowest ever' ? 'signal hot'
    : d.signal === 'Lowest of the year' ? 'signal hot'
    : d.signal === 'Rare cut' ? 'signal rare'
    : d.signal === 'Big cut' ? 'signal big'
    : d.signal === 'Modest cut' ? 'signal modest'
    : 'signal plain';
  return `<span class="${cls}">${escape(d.signal)}</span>`;
}

function priceBlock(d) {
  if (d.verified && d.was) {
    return `<p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s>
      <span class="pct">−${percentOff(d)}%</span></p>
      <p class="save">You save ${usd(d.was - d.price)}</p>`;
  }
  return `<p class="price"><strong>${usd(d.price)}</strong></p>
    <p class="save">Sale price — usual price not confirmed</p>`;
}

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  ${priceBlock(d)}
  <p class="badges">${badge(d)} ${signalChip(d)}</p>
  <p class="meta">Checked ${day(d.checked)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches these filters. Try clearing the search or widening the discount filter.</p>';
  return deals.map(card).join('');
}

export function listShell({ categories, stores, counts }) {
  const catOptions = categories.map((c) =>
    `<button class="chip" data-cat="${escape(c)}" aria-pressed="false">${escape(c)} <span class="n">${counts.categories[c] || 0}</span></button>`).join('');
  const storeOptions = stores.map((s) =>
    `<option value="${escape(s)}">${escape(s)} (${counts.stores[s] || 0})</option>`).join('');
  return `
  <section class="masthead">
    <p class="kicker">Black Friday &amp; Cyber Monday · 28–30 November 2026</p>
    <h1>The Deal Gazette</h1>
    <p class="tagline">Real Black Friday deals, checked one by one — with the receipt for every price.</p>
  </section>
  <section class="ticker" aria-label="Top deals">
    <span class="ticker-label">Lowest ever ▸</span>
    <span class="ticker-items" id="ticker-items"></span>
  </section>
  <section class="stats" id="stats" aria-label="Board totals"></section>
  <section class="controls" aria-label="Search and filters">
    <div class="search-row">
      <label class="search-label">Search deals
        <input id="q" type="search" placeholder="Try “AirPods”, “TV”, “LEGO”…">
      </label>
      <label>Store
        <select id="store"><option value="">All stores</option>${storeOptions}</select>
      </label>
      <label>Discount
        <select id="minoff">
          <option value="0">Any discount</option>
          <option value="verified">Verified discounts only</option>
          <option value="20">20% off or more</option>
          <option value="40">40% off or more</option>
          <option value="50">50% off or more</option>
        </select>
      </label>
      <label>Sort
        <select id="sort">
          <option value="off">Biggest discount first</option>
          <option value="price-asc">Lowest price first</option>
          <option value="price-desc">Highest price first</option>
          <option value="az">Name A–Z</option>
        </select>
      </label>
    </div>
    <div class="chips" id="chips" role="group" aria-label="Categories">
      <button class="chip active" data-cat="" aria-pressed="true">All <span class="n" id="count-all"></span></button>
      ${catOptions}
    </div>
    <p class="result-line" id="result-line"></p>
  </section>
  <main class="grid" id="grid"></main>
  <section class="chart-wrap" aria-label="Discount depth by category">
    <h2>How deep are the verified cuts?</h2>
    <p class="chart-note">Median verified discount per category, computed from the verified deals on this page only. Categories with no verified deal are left out — no invented numbers.</p>
    <div id="chart"></div>
  </section>
  <section class="howto" aria-label="How we verify">
    <h2>How every price was verified</h2>
    <p>Every deal on this page was found and checked by the agent on 28 November 2026. Prices move during sale week, so each card carries the exact time its price was checked and where it was read.</p>
    <div class="howto-cols">
      <div>
        <h3><span class="badge verified">✓ Verified discount</span></h3>
        <p>Sale price <em>and</em> usual price both read from a source naming the store, and at least two independent reads agree on both numbers — or the store's own product page was read directly (JSON-LD first). The percentage is arithmetic from those two prices.</p>
      </div>
      <div>
        <h3><span class="badge onsale">On sale — discount not verified</span></h3>
        <p>The product is genuinely on the store's sale page, but no trustworthy usual price could be confirmed. It shows the sale price alone, with <em>no</em> percentage claim. A deal is never promoted to Verified to fill the page.</p>
      </div>
    </div>
    <p>When two reads disagreed, the discount was dropped to On sale instead of picking the lowest price. Full build log — URL, method and timestamp for every deal — is in the repository's <code>BUILDLOG.md</code>.</p>
  </section>`;
}

export function detail(d, sameProduct) {
  const off = discountOf(d);
  const compare = sameProduct.length
    ? `<h2>Same product elsewhere</h2>
      <ul class="compare">${sameProduct.map((o) => `<li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.store)} — ${usd(o.price)}</a>${o.verified && o.was ? ` <s>${usd(o.was)}</s> (−${percentOff(o)}%)` : ' (discount not verified)'}</li>`).join('')}</ul>`
    : '';
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></p>
  <h1>${escape(d.title)}</h1>
  ${priceBlock(d)}
  <p class="badges">${badge(d)} ${signalChip(d)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    ${d.verified && d.was ? `<dt>Usual price</dt><dd>${usd(d.was)}</dd><dt>Discount</dt><dd>−${off}% (you save ${usd(d.was - d.price)})</dd>` : '<dt>Usual price</dt><dd>Not confirmed — no discount claimed</dd>'}
    <dt>Verdict</dt><dd>${escape(d.signal)}</dd>
    <dt>Checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Method</dt><dd>${escape(d.method)}</dd>
  </dl>
  <p><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  ${compare}
</article>`;
}

export function missing() {
  return '<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>';
}
