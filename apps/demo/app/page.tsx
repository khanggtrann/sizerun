import { everydayTee } from '@sizerun/core';

// ─── Static demo quantities ───────────────────────────────────────────────────
// Prefilled to illustrate the pooled-pricing story.
// TODO: replace with live state + calculatePrice() from @sizerun/core in sprint 2.
const PREFILL: Record<string, number> = {
  'Black:M': 6,
  'White:L': 6,
  'Navy:S': 6,
  'Heather Grey:XL': 6,
};

// Colour swatches shown beside each row label
const SWATCHES: Record<string, string> = {
  Black: '#27272a',
  White: '#e4e4e7',
  Navy: '#1e3a5f',
  'Heather Grey': '#71717a',
};

// ─── Summary values (hardcoded for this 24-unit example) ─────────────────────
// Logic: without pooling, each of the 4 variants holds 6 units → sits in the
// 1–11 tier at $10.00. With pooling, 24 units total → 12–47 tier at $8.50.
// TODO: replace with calculatePrice() from @sizerun/core in sprint 2.
const TOTAL_QTY = 24;
const ACTIVE_TIER_IDX = 1; // 12–47 @ $8.50
const UNIT_PRICE = 8.5;
const PER_VARIANT_UNIT_PRICE = 10.0;
const SUBTOTAL = TOTAL_QTY * UNIT_PRICE; // 204
const PER_VARIANT_TOTAL = TOTAL_QTY * PER_VARIANT_UNIT_PRICE; // 240
const SAVINGS = PER_VARIANT_TOTAL - SUBTOTAL; // 36
const TO_NEXT_TIER = 48 - TOTAL_QTY; // 24

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { name, brand, colors, sizes, variants, priceTiers, moq } = everydayTee;

  const getQty = (color: string, size: string) => PREFILL[`${color}:${size}`] ?? 0;

  const getStock = (color: string, size: string) =>
    variants.find((v) => v.color === color && v.size === size)?.stock ?? 0;

  const rowTotal = (color: string) => sizes.reduce((sum, sz) => sum + getQty(color, sz), 0);
  const colTotal = (size: string) => colors.reduce((sum, c) => sum + getQty(c, size), 0);

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative mb-16 lg:mb-24" aria-labelledby="hero-heading">
        {/* Soft radial glow — purely decorative, sits above the dot-grid body bg */}
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(99,102,241,0.18) 0%, transparent 65%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Status pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-400" aria-hidden="true" />
            Pre-alpha · building in public · v1 late January 2027
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="mb-4 max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight text-zinc-50 sm:text-6xl"
          >
            Wholesale ordering,
            <br />
            priced by style.
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-zinc-400">
            A headless React component for B2B size × color ordering with pooled tiered pricing.
          </p>

          {/* Pill buttons */}
          <div className="mb-10 flex flex-wrap gap-3">
            <a
              href="https://github.com/khanggtrann/sizerun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-zinc-200 transition-colors hover:bg-zinc-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {/* GitHub mark */}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
            <a
              href="https://x.com/ArronRowe8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-zinc-200 transition-colors hover:bg-zinc-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {/* X mark */}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              X / Twitter
            </a>
          </div>

          {/* Comparison card */}
          <div className="max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-sm">
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-zinc-500">
              The problem sizerun solves
            </p>
            <div className="grid grid-cols-2 gap-3">
              {/* Before: per-variant */}
              <div className="rounded-xl border border-zinc-700/50 bg-zinc-800/50 p-4">
                <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  Per-variant pricing
                </p>
                <p className="mb-3 text-xs leading-relaxed text-zinc-500">
                  4 variants × 6 units, each in the 1–11 tier
                </p>
                <p className="text-3xl font-semibold tracking-tight text-zinc-500 tabular-nums line-through decoration-zinc-600">
                  $240
                </p>
                <p className="mt-1 text-xs text-zinc-600 tabular-nums">24 × $10.00</p>
              </div>

              {/* After: pooled */}
              <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-4">
                <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-indigo-400">
                  Pooled per style
                </p>
                <p className="mb-3 text-xs leading-relaxed text-zinc-500">
                  24 units total hit the 12–47 tier
                </p>
                <p className="text-3xl font-semibold tracking-tight text-zinc-100 tabular-nums">
                  $204
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs text-zinc-500 tabular-nums">24 × $8.50</span>
                  <span className="inline-flex items-center rounded-full border border-green-500/20 bg-green-500/10 px-2 py-0.5 text-[11px] font-semibold text-green-400 tabular-nums">
                    $36 saved
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-zinc-600">
              For wholesale brands that price by style, pooled tiers are the right behaviour.
            </p>
          </div>
        </div>
      </section>

      {/* ── Demo section ────────────────────────────────────────────────── */}
      <section aria-labelledby="demo-heading">
        {/* Product header */}
        <p className="mb-0.5 text-xs font-medium uppercase tracking-widest text-zinc-500">
          {brand}
        </p>
        <h2 id="demo-heading" className="mb-6 text-xl font-semibold text-zinc-100">
          {name}
        </h2>

        {/* Tier strip — highlights the active tier */}
        <div className="mb-4 flex gap-2" role="list" aria-label="Price tiers">
          {priceTiers.map((tier, i) => {
            const active = i === ACTIVE_TIER_IDX;
            return (
              <div
                key={tier.min}
                role="listitem"
                className={[
                  'flex flex-1 flex-col items-center rounded-lg border px-3 py-2.5 text-center text-xs',
                  active
                    ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-500',
                ].join(' ')}
              >
                <span className="font-medium tabular-nums">
                  {tier.max ? `${tier.min}–${tier.max}` : `${tier.min}+`} units
                </span>
                <span
                  className={`mt-0.5 text-sm font-semibold tabular-nums ${active ? 'text-indigo-200' : ''}`}
                >
                  ${tier.price.toFixed(2)}
                </span>
                {active && <span className="mt-1 text-[10px] text-indigo-400">active</span>}
              </div>
            );
          })}
        </div>

        {/* Grid + summary: side-by-side on desktop, stacked on mobile */}
        <div className="lg:flex lg:items-start lg:gap-6">
          {/* Table wrapper — overflow-x-auto enables horizontal scroll on mobile */}
          <div className="min-w-0 flex-1">
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-950">
                    {/* Top-left corner: sticky so it covers both axes while scrolling */}
                    <th
                      scope="col"
                      className="sticky left-0 z-10 w-36 bg-zinc-950 px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500"
                    >
                      Color / Size
                    </th>
                    {sizes.map((size) => (
                      <th
                        key={size}
                        scope="col"
                        className="w-20 px-2 py-3 text-center text-xs font-medium uppercase tracking-wider text-zinc-500"
                      >
                        {size}
                      </th>
                    ))}
                    <th
                      scope="col"
                      className="w-16 px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-zinc-500"
                    >
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {colors.map((color) => (
                    <tr key={color} className="border-b border-zinc-800/50 last:border-b-0">
                      {/* Row header — sticky so the colour name stays visible during horizontal scroll */}
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-zinc-900 px-4 py-2 text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="inline-block h-3 w-3 flex-shrink-0 rounded-full border border-zinc-700"
                            style={{ backgroundColor: SWATCHES[color] }}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-medium text-zinc-300">{color}</span>
                        </div>
                      </th>

                      {sizes.map((size) => {
                        const q = getQty(color, size);
                        const s = getStock(color, size);
                        const oos = s === 0;
                        const lowStock = !oos && s <= 5;
                        return (
                          <td key={size} className="bg-zinc-900 px-2 py-1.5 text-center">
                            {/*
                              min-h-[52px] keeps every cell the same height whether or
                              not a badge is present — avoids row-height jumping.
                            */}
                            <div className="flex min-h-[52px] flex-col items-center justify-center gap-1">
                              {q > 0 ? (
                                <input
                                  type="number"
                                  readOnly
                                  value={q}
                                  aria-label={`${color}, size ${size}, quantity`}
                                  aria-readonly="true"
                                  className="h-8 w-14 cursor-default rounded border border-zinc-700 bg-zinc-800 text-center text-sm font-medium text-zinc-100 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
                                />
                              ) : (
                                <span
                                  className="text-sm text-zinc-700 tabular-nums"
                                  aria-label={`${color}, size ${size}, quantity 0`}
                                >
                                  —
                                </span>
                              )}
                              {/* Stock badge — text label used so it's readable without colour alone */}
                              {oos && (
                                <span className="text-[10px] leading-tight text-zinc-500">
                                  Out of stock
                                </span>
                              )}
                              {lowStock && (
                                <span className="text-[10px] leading-tight text-amber-500">
                                  {s} left
                                </span>
                              )}
                              {/* Invisible spacer preserves height when no badge is shown */}
                              {!oos && !lowStock && (
                                <span
                                  className="select-none text-[10px] leading-tight text-transparent"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                              )}
                            </div>
                          </td>
                        );
                      })}

                      {/* Row total */}
                      <td className="bg-zinc-900 px-3 py-2 text-center">
                        <span
                          className={`text-sm font-medium tabular-nums ${
                            rowTotal(color) > 0 ? 'text-zinc-200' : 'text-zinc-700'
                          }`}
                        >
                          {rowTotal(color) || '—'}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {/* Column totals row */}
                  <tr className="border-t border-zinc-700">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-zinc-950 px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500"
                    >
                      Total
                    </th>
                    {sizes.map((size) => {
                      const ct = colTotal(size);
                      return (
                        <td key={size} className="bg-zinc-950 px-2 py-3 text-center">
                          <span
                            className={`text-sm font-medium tabular-nums ${
                              ct > 0 ? 'text-zinc-200' : 'text-zinc-700'
                            }`}
                          >
                            {ct || '—'}
                          </span>
                        </td>
                      );
                    })}
                    <td className="bg-zinc-950 px-3 py-3 text-center">
                      <span className="text-sm font-semibold tabular-nums text-indigo-300">
                        {TOTAL_QTY}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-zinc-600">
              Read-only · Interactive input coming in sprint 2.
            </p>
          </div>

          {/* Summary panel */}
          <aside
            className="mt-6 lg:mt-0 lg:w-64 xl:w-72"
            aria-label="Order summary"
          >
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-zinc-500">
                Order summary
              </h3>

              <div className="space-y-3">
                <SummaryRow label="Total units" value={String(TOTAL_QTY)} />
                <SummaryRow
                  label="Current tier"
                  value={`${priceTiers[ACTIVE_TIER_IDX].min}–${priceTiers[ACTIVE_TIER_IDX].max} units`}
                  accent
                />
                <SummaryRow label="Unit price" value={`$${UNIT_PRICE.toFixed(2)}`} />
                <div className="border-t border-zinc-800 pt-3">
                  <SummaryRow label="Subtotal" value={`$${SUBTOTAL.toFixed(2)}`} large />
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3.5 py-3">
                <p className="text-xs text-indigo-300">
                  You save{' '}
                  <span className="font-semibold tabular-nums">${SAVINGS.toFixed(2)}</span> vs
                  per-variant pricing
                </p>
              </div>

              <div className="mt-3 space-y-2.5">
                <p className="text-xs text-zinc-500">
                  <span className="tabular-nums">{TO_NEXT_TIER}</span> more units to reach $7.00
                  tier
                </p>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <span className="text-green-400" aria-hidden="true">✓</span>
                  MOQ {moq} met
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Footer note */}
      <footer className="mt-12 text-xs text-zinc-600">
        Static demo — quantities are pre-filled to illustrate the pricing story. Interactive input
        and live calculations coming in sprint 2.
      </footer>
    </main>
  );
}

// Small helper rendered server-side — no "use client" needed
function SummaryRow({
  label,
  value,
  accent = false,
  large = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
  large?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between">
      <span className={`text-xs ${accent ? 'text-indigo-400' : 'text-zinc-500'}`}>{label}</span>
      <span
        className={[
          'tabular-nums font-medium',
          large ? 'text-base text-zinc-100' : 'text-sm text-zinc-200',
        ].join(' ')}
      >
        {value}
      </span>
    </div>
  );
}
