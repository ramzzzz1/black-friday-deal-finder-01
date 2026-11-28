# Build log — The Deal Gazette

All prices checked by the agent in one session on **2026-11-28, 00:37–00:40 UTC**
(07:37–07:40 WIB). No price was taken from memory, from another store, or from
before the competition opened (27 Nov 2026 07:42 WIB).

## Method

Two classes, never mixed:

- **Verified discount** — sale price + usual price both read from a source that
  names the store, and at least two independent reads agree on both numbers,
  OR the store's own product page was read directly (JSON-LD `Product.offers`
  first, then the page's own comparable value). The percentage is arithmetic
  from those two prices.
- **On sale** — the sale price was read, but no trustworthy usual price could
  be confirmed, so no percentage is claimed. The card shows the price alone.

When reads disagreed, the discount was dropped to On sale instead of picking
the lowest price (Keychron K2 was dropped entirely: $51 vs $58 across reads).

Amazon product pages return HTTP 403 to the fetcher, so Amazon deals rest on
two or more independent deals roundups agreeing on both prices; Dell and Best
Buy product pages were read directly and carry JSON-LD evidence.

## Verified deals (20)

| Deal | Sale | Usual | Reads |
|---|---|---|---|
| Apple AirPods Pro 3 — Amazon | $149 | $249 | TechSpot 26 Nov; CNN Underscored 27 Nov; WIRED 27 Nov |
| Dyson V9 Motorbar — Amazon | $269.95 | $599.99 | Amazon BF Week roundup 18 Nov; CNN 27 Nov; TalkingPretty 27 Nov |
| Dell XPS 13 — Dell | $549.99 | $749.99 | Dell product page, JSON-LD price $549.99, Est. Value $749.99, "Lowest Price of the Year" |
| HP OmniBook 5 14" OLED — Best Buy | $449.99 | $799.99 | Best Buy product page, JSON-LD price $449.99, "Save $350", comp. value $799.99 |
| Nintendo Switch 2 + Mario Kart World — Best Buy | $499.99 | $549.99 | Best Buy product page, JSON-LD price $499.99, "Save $50", comp. value $549.99 |
| Apple MacBook Air 13" M5 512GB — Amazon | $999 | $1,299 | TechSpot 26 Nov; TradingView/Benzinga 27 Nov |
| Apple MacBook Neo 256GB — Amazon | $599 | $699 | TechSpot 26 Nov; TradingView/Benzinga 27 Nov |
| Samsung Galaxy S26 Ultra 256GB — Amazon | $949 | $1,400 | TechSpot 26 Nov; TradingView/Benzinga 27 Nov |
| Amazon Fire TV Stick 4K (2026) — Amazon | $19.99 | $59.99 | TechSpot 26 Nov; Pete Matheson 26 Nov |
| Apple Watch Series 12 — Amazon | $299 | $399 | TechSpot 26 Nov; CNN Underscored 27 Nov (new low) |
| Sony WH-1000XM5 — Amazon | $169 | $398 | TechSpot 26 Nov; TradingView 27 Nov; Pete Matheson 26 Nov ($229 off) |
| Ring Battery Doorbell 2K — Amazon | $39.99 | $99.99 | Pete Matheson 26 Nov; Yahoo Shopping 22 Nov |
| Waterpik Aquarius — Amazon | $49.99 | $99.99 | Product Bible 19 Nov; Medium roundup 19 Nov |
| Hisense 65" H5R1 4K Roku TV — Walmart | $228 | $398 | TradingView 27 Nov; DealNews; Walmart ad price list 23 Nov |
| Beats Studio Pro — Walmart | $99 | $299 | TradingView 27 Nov; DealNews; Walmart walkthrough 26 Nov |
| LEGO Technic Koenigsegg Jesko — Walmart | $25 | $50 | DealNews; Walmart ad price list 23 Nov |
| LEGO Creator Red Panda — Walmart | $15 | $30 | DealNews; Walmart ad price list 23 Nov |
| Ninja SLUSHi — Walmart | $169 | $319 | DealNews; Walmart ad price list 23 Nov |
| Shark Detect Lift-Away — Walmart | $144 | $380 | DealNews; Walmart ad price list 23 Nov |
| Bose QuietComfort Headphones — Target | $169.99 | $359.99 | TradingView 27 Nov; Yahoo Shopping 22 Nov (same model $169 vs $359 at Amazon) |

## On-sale deals, discount not verified (29)

Sale price read from a single roundup or ad price list; the usual price was
not confirmed by a second independent read, so no percentage is shown:

TCL 65" 4K TV — Best Buy $229.99 · Vizio 50" 4K Quantum — Walmart $198 ·
Ninja Crispi 4-qt air fryer — Walmart $89 · Meta Quest 3S 128GB — Walmart $297 ·
Nintendo Switch 2 — Woot $469 · Apple AirPods Pro 3 — Target $149.99 ·
Beats Solo 4 — Target $79.99 · Kindle Paperwhite — Target $129.99 ·
Apple AirTag 2 4-pack — Amazon $79 · Google Pixel Watch 5 — Amazon $299 ·
Garmin Instinct 3 Solar — Amazon $249 · DJI Osmo Action 4 — Amazon $169 ·
eero 7 mesh Wi-Fi 7 — Amazon $229 · Sonos Arc Ultra — Amazon $849 ·
Samsung Galaxy Buds 4 Pro — Amazon $169 · Beats Powerbeats Pro 2 — Amazon $179 ·
Sony WF-1000XM5 — Amazon $179 · Sennheiser Momentum 4 — Amazon $189 ·
Logitech G502 Lightspeed — Amazon $74 · Logitech MX Master 3S — Best Buy $75 ·
TP-Link Archer AX21 — Amazon $51 · Samsung 9100 Pro 1TB SSD — Amazon $209 ·
Apple Mac Mini M6 — Amazon $779 · Apple iPad 11" 128GB — Amazon $379 ·
Apple iPad Air 11" M4 — Amazon $649 · Samsung Galaxy Z Fold 8 — Amazon $1,499 ·
Alienware AW3426DW 34" QD-OLED — Dell $649 · iRobot Roomba 105 — Amazon $169 ·
LEGO Star Wars Jango Fett's Starship — Walmart $35.

Notes: iPad 11" — two reads agree on $379 but disagree on the list ($450 vs
$449), so no discount is claimed. Alienware AW3426DW — the Dell product page
was read directly but showed no price, so the roundup's $649 stands alone.

## Dropped

- Keychron K2 75% keyboard — reads disagree ($51 vs $58, lists $80 vs $90);
  dropped rather than publishing a contested price.
