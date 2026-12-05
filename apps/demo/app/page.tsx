import { everydayTee } from '@sizerun/core';

export default function HomePage() {
  const { name, brand, colors, sizes, variants, priceTiers, moq } = everydayTee;

  const stockFor = (color: string, size: string) =>
    variants.find((v) => v.color === color && v.size === size)?.stock ?? 0;

  const isOutOfStock = (color: string, size: string) => stockFor(color, size) === 0;
  const isLowStock = (color: string, size: string) => {
    const s = stockFor(color, size);
    return s > 0 && s <= 5;
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">sizerun</h1>
        <p className="text-base text-gray-600 mb-4">
          A headless React component for B2B wholesale ordering — pooled tiered pricing across a
          size × color matrix.
        </p>

        {/* Problem statement */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-5 py-4 mb-4 text-sm text-amber-900 leading-relaxed">
          <p className="font-medium mb-1">Why pooled pricing matters</p>
          <p>
            A buyer orders 24 tees (6 × Black/M, 6 × White/L, 6 × Navy/S, 6 × Heather Grey/XL).
            Without pooled pricing, each variant sits in the 1–11 tier at $10.00 →{' '}
            <strong>$240</strong>. With sizerun&apos;s pooled pricing, all 24 units count together
            and hit the 12–47 tier at $8.50 → <strong>$204</strong>. A $36 saving — and the right
            behaviour for every wholesale brand.
          </p>
        </div>

        {/* Status */}
        <p className="text-xs text-gray-400 mb-2">
          Pre-alpha · building in public · v1 late January 2027
        </p>
        <div className="flex gap-4 text-xs">
          <a href="https://github.com/khanggtrann/sizerun" className="text-gray-400 hover:text-gray-700 underline">
            GitHub
          </a>
          <a href="https://x.com/ArronRowe8" className="text-gray-400 hover:text-gray-700 underline">
            X / Twitter
          </a>
        </div>
      </div>

      {/* Price tiers */}
      <div className="mb-6">
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
          {brand} · {name} · Pooled price tiers
        </h2>
        <div className="flex gap-3">
          {priceTiers.map((tier) => (
            <div key={tier.min} className="border border-gray-200 rounded px-3 py-2 text-sm">
              <span className="text-gray-500">
                {tier.max ? `${tier.min}–${tier.max}` : `${tier.min}+`} units
              </span>
              <span className="ml-2 font-semibold">${tier.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-gray-400">
          MOQ: {moq} units per style (mix &amp; match colors and sizes)
        </p>
      </div>

      {/* Variant grid */}
      <div className="overflow-x-auto">
        <table className="border-collapse text-sm w-full">
          <thead>
            <tr>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pr-4 pb-2 w-32">
                Color \ Size
              </th>
              {sizes.map((size) => (
                <th
                  key={size}
                  className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-2 pb-2 w-20"
                >
                  {size}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {colors.map((color) => (
              <tr key={color} className="border-t border-gray-100">
                <td className="pr-4 py-2 font-medium text-gray-700 text-sm">{color}</td>
                {sizes.map((size) => {
                  const oos = isOutOfStock(color, size);
                  const low = isLowStock(color, size);
                  const stock = stockFor(color, size);
                  return (
                    <td key={size} className="px-2 py-2 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <input
                          type="number"
                          min={0}
                          defaultValue={0}
                          disabled={oos}
                          className={[
                            'w-16 h-9 text-center border rounded text-sm',
                            oos
                              ? 'bg-gray-50 border-gray-200 text-gray-300 cursor-not-allowed'
                              : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500',
                          ].join(' ')}
                          aria-label={`${color} ${size} quantity`}
                        />
                        {oos && <span className="text-xs text-gray-400">Out of stock</span>}
                        {low && (
                          <span className="text-xs text-amber-600">{stock} left</span>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer note */}
      <p className="mt-6 text-xs text-gray-400">
        Static demo — no logic yet. Pricing engine and interactivity coming in sprint 2.
      </p>
    </main>
  );
}
